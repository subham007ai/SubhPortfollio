"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { playConfirm, playTick } from "@/lib/sound";

export default function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState<"idle" | "pending" | "copied" | "failed">("idle");
  const attempt = useRef(0);

  useEffect(() => {
    if (status !== "copied" && status !== "pending") return;
    const timeout = window.setTimeout(() => {
      if (status === "pending") {
        attempt.current++;
        setStatus("failed");
      } else {
        setStatus("idle");
      }
    }, status === "pending" ? 2500 : 3200);
    return () => window.clearTimeout(timeout);
  }, [status]);

  async function copy() {
    const current = ++attempt.current;
    playTick();
    setStatus("pending");
    try {
      await navigator.clipboard.writeText(email);
      if (attempt.current === current) {
        playConfirm();
        setStatus("copied");
      }
    } catch {
      if (attempt.current === current) setStatus("failed");
    }
  }

  const isCopied = status === "copied";

  return (
    <>
      <button
        type="button"
        className="copy-mail secondary-action pressable"
        disabled={status === "pending"}
        onClick={copy}
      >
        <span className="icon-swap" aria-hidden="true">
          <span className={`icon-swap-layer ${isCopied ? "icon-swap-hidden" : "icon-swap-shown"}`}>
            <Copy size={15} />
          </span>
          <span className={`icon-swap-layer ${isCopied ? "icon-swap-shown" : "icon-swap-hidden"}`}>
            <Check size={15} />
          </span>
        </span>
        <span>{isCopied ? "Copied" : "Copy email"}</span>
      </button>
      <div role="status" className="copy-feedback">
        {status === "pending" && "Copying…"}
        {status === "copied" && "Email copied to clipboard."}
        {status === "failed" && "Copy unavailable. Select the address below and copy it manually."}
      </div>
      {status === "failed" && (
        <input
          aria-label="Email address to copy manually"
          readOnly
          value={email}
          onFocus={e => e.currentTarget.select()}
          onClick={e => e.currentTarget.select()}
        />
      )}
    </>
  );
}
