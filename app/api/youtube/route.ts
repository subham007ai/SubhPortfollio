import { NextResponse } from "next/server";

const CHANNEL_ID = "UCSmlqErb9LXSCJgM9OtyIMg";
const HANDLE = "@by.subham";
const CHANNEL_URL = `https://www.youtube.com/${HANDLE}`;

export type YouTubeVideo = {
  id: string;
  title: string;
  url: string;
  published: string;
  thumbnail: string;
  summary: string;
  isShort: boolean;
};

export const dynamic = "force-dynamic";

function decodeEntities(str: string): string {
  return str
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'");
}

function extractTag(block: string, tag: string): string {
  const escaped = tag.replace(":", "\\:");
  const match = block.match(new RegExp(`<${escaped}[^>]*>([\\s\\S]*?)<\\/${escaped}>`));
  return match ? decodeEntities(match[1].trim()) : "";
}

function cleanVideoText(raw: string): string {
  return raw
    .replace(/(?:^|\s)#[A-Za-z0-9_]+/g, " ")
    .replace(/\s*[|·\-–—]\s*$/, "")
    .replace(/\s{2,}/g, " ")
    .trim();
}

export async function GET() {
  try {
    const res = await fetch(
      `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`,
      { next: { revalidate: 1800 } }
    );

    if (!res.ok) {
      return NextResponse.json({ error: "Feed unavailable" }, { status: 502 });
    }

    const xml = await res.text();
    const channelName = extractTag(xml.split("<entry>")[0] ?? "", "title") || "Subham";
    const entries = xml.match(/<entry>[\s\S]*?<\/entry>/g) ?? [];

    const videos: YouTubeVideo[] = entries.slice(0, 12).map(entry => {
      const id = extractTag(entry, "yt:videoId");
      const rawTitle = extractTag(entry, "title");
      const title = cleanVideoText(rawTitle) || rawTitle;
      const linkMatch = entry.match(/<link[^>]+rel="alternate"[^>]+href="([^"]+)"/);
      const url = linkMatch ? linkMatch[1] : `https://www.youtube.com/watch?v=${id}`;
      const publishedRaw = extractTag(entry, "published");
      const thumbMatch = entry.match(/<media:thumbnail[^>]+url="([^"]+)"/);
      const thumbnail = thumbMatch ? thumbMatch[1] : `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
      const rawDesc = extractTag(entry, "media:description")
        .split(/\r?\n/)
        .map(line => line.trim())
        .find(line => line.length > 0 && !line.startsWith("#")) ?? "";
      const desc = cleanVideoText(rawDesc);

      return {
        id,
        title,
        url,
        published: publishedRaw ? publishedRaw.slice(0, 10) : "",
        thumbnail,
        summary: desc,
        isShort: url.includes("/shorts/")
      };
    });

    return NextResponse.json(
      {
        channelName,
        handle: HANDLE,
        channelUrl: CHANNEL_URL,
        videos
      },
      {
        headers: {
          "Cache-Control": "public, s-maxage=1800, stale-while-revalidate=3600"
        }
      }
    );
  } catch {
    return NextResponse.json({ error: "Failed to fetch YouTube feed" }, { status: 500 });
  }
}
