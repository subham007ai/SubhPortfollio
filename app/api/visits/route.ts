import { NextResponse } from "next/server";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";

type DayBucket = { date: string; visitors: number; views: number };
type Store = { days: DayBucket[] };

const STORE_KEY = "subham-portfolio-visits-v1";
const STORE_PATH = path.join(
  process.env.VERCEL ? os.tmpdir() : path.join(process.cwd(), ".next", "cache"),
  "portfolio-visits.json"
);
let memoryStore: Store = { days: [] };

function getKvConfig() {
  const url = process.env.UPSTASH_REDIS_REST_URL ?? process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN ?? process.env.KV_REST_API_TOKEN;
  if (!url || !token) return null;
  return { url: url.replace(/\/$/, ""), token };
}

function todayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

async function loadStore(): Promise<Store> {
  const kv = getKvConfig();
  if (kv) {
    try {
      const res = await fetch(`${kv.url}/get/${STORE_KEY}`, {
        headers: { Authorization: `Bearer ${kv.token}` },
        cache: "no-store"
      });
      if (res.ok) {
        const payload = (await res.json()) as { result?: string | null };
        if (payload.result) {
          const parsed = JSON.parse(payload.result) as Store;
          if (Array.isArray(parsed.days)) {
            memoryStore = parsed;
            return parsed;
          }
        }
      }
    } catch {}
  }

  try {
    const raw = await readFile(STORE_PATH, "utf8");
    const parsed = JSON.parse(raw) as Store;
    if (Array.isArray(parsed.days)) {
      memoryStore = parsed;
      return parsed;
    }
  } catch {}
  return memoryStore;
}

async function saveStore(store: Store) {
  memoryStore = store;
  const kv = getKvConfig();
  if (kv) {
    try {
      await fetch(`${kv.url}/set/${STORE_KEY}`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${kv.token}`,
          "Content-Type": "text/plain"
        },
        body: JSON.stringify(store)
      });
      return;
    } catch {}
  }

  try {
    await mkdir(path.dirname(STORE_PATH), { recursive: true });
    await writeFile(STORE_PATH, JSON.stringify(store), "utf8");
  } catch {}
}

function summarize(store: Store) {
  const key = todayKey();
  const recent = store.days.slice(-14);
  const today = store.days.find(d => d.date === key) ?? { date: key, visitors: 0, views: 0 };
  const totalVisitors = store.days.reduce((acc, d) => acc + d.visitors, 0);
  const totalViews = store.days.reduce((acc, d) => acc + d.views, 0);
  return { totalVisitors, totalViews, today, days: recent };
}

export async function GET() {
  const store = await loadStore();
  return NextResponse.json(summarize(store));
}

export async function POST(request: Request) {
  let isNewSession = false;
  try {
    const body = (await request.json()) as { newSession?: boolean };
    isNewSession = Boolean(body?.newSession);
  } catch {}

  const store = await loadStore();
  const key = todayKey();
  let bucket = store.days.find(d => d.date === key);
  if (!bucket) {
    bucket = { date: key, visitors: 0, views: 0 };
    store.days.push(bucket);
  }
  bucket.views += 1;
  if (isNewSession) bucket.visitors += 1;

  if (store.days.length > 60) {
    store.days = store.days.slice(-60);
  }

  await saveStore(store);
  return NextResponse.json(summarize(store));
}
