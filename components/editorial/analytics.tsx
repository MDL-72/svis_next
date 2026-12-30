"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { createPageTracker, supportsAnalytics } from "@/lib/analytics";
import styles from "./analytics.module.css";

const storageKey = "svis.analytics";
const track = createPageTracker();
type Choice = "allow" | "decline" | "ask";

export default function Analytics({ id, pages }: { id: string; pages: Record<string, string> }) {
  const path = usePathname();
  const [choice, setChoice] = useState<Choice | null>(null);

  useEffect(() => {
    if (!supportsAnalytics(id, window.location.origin)) return;
    function sync() {
      let value = null;
      try { value = localStorage.getItem(storageKey); } catch { /* Storage disabled. */ }
      setChoice(value === "allow" || value === "decline" ? value : "ask");
    }
    sync();
    function changed(event: StorageEvent) {
      if (!event.key || event.key === storageKey) sync();
    }
    window.addEventListener("storage", changed);
    return () => window.removeEventListener("storage", changed);
  }, [id]);

  useEffect(() => {
    track(id, choice === "allow", pages, path);
  }, [id, choice, pages, path]);

  function choose(next: "allow" | "decline") {
    try { localStorage.setItem(storageKey, next); } catch { /* Current visit only. */ }
    setChoice(next);
  }

  if (!choice) return null;
  return (
    <>
      <label className={styles.preference}>
        <input type="checkbox" checked={choice === "allow"}
          onChange={event => choose(event.target.checked ? "allow" : "decline")} />
        Allow Google Analytics cookies
      </label>
      {choice === "ask" && (
        <section className={styles.notice} aria-label="Optional analytics cookies">
          <p>May we use Google Analytics cookies to see which pages families visit?
            {" "}<Link href="/privacy-policy#analytics">Privacy policy</Link></p>
          <div>
            <button type="button" onClick={() => choose("decline")}>Decline</button>
            <button type="button" onClick={() => choose("allow")}>Allow</button>
          </div>
        </section>
      )}
    </>
  );
}
