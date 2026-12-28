"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { academicLevels, facebookUrl } from "@/lib/content/editorial";
import { inquiryTopics, inquiryCampuses, inquiryYears, messengerUrl, buildInquiryMessage } from "@/lib/content/inquiry";

type Kind = "admissions" | "contact";

function InquiryForm({ kind }: { kind: Kind }) {
  const [level, setLevel] = useState("");
  const [draft, setDraft] = useState("");
  const [status, setStatus] = useState("");
  const admissions = kind === "admissions";

  useEffect(() => {
    if (!admissions) return;
    const value = new URLSearchParams(window.location.search).get("level");
    if (value && academicLevels.some(item => value === item)) setLevel(value);
  }, [admissions]);

  async function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const message = buildInquiryMessage(kind, values);
    setDraft(message);
    // Copy before opening Messenger: browsers refuse clipboard access once this tab loses focus.
    try {
      await navigator.clipboard.writeText(message);
    } catch {
      setStatus("We couldn’t copy your message automatically. Select and copy it below, then open Messenger.");
      return;
    }
    const chat = window.open(messengerUrl, "_blank");
    if (chat) chat.opener = null;
    setStatus(chat
      ? "Message copied. In Messenger, paste it into the chat and press send."
      : "Message copied. Open Messenger below, paste it into the chat and press send.");
  }

  return (
    <>
      <form onSubmit={prepare} onChange={() => { setDraft(""); setStatus(""); }}>
        {admissions ? (
          <>
            <label>
              Academic level
              <select name="level" required value={level} onChange={e => setLevel(e.target.value)}>
                <option value="">Select a level</option>
                {academicLevels.map(item => <option key={item}>{item}</option>)}
              </select>
            </label>
            <label>
              Preferred campus
              <select name="campus">{inquiryCampuses.map(item => <option key={item}>{item}</option>)}</select>
            </label>
            <label>
              School year
              <select name="year">{inquiryYears.map(item => <option key={item}>{item}</option>)}</select>
            </label>
          </>
        ) : (
          <label>
            Topic
            <select name="topic">{inquiryTopics.map(item => <option key={item}>{item}</option>)}</select>
          </label>
        )}
        <label>
          {admissions ? "Questions (optional)" : "Your question (optional)"}
          <textarea name="message" rows={3} maxLength={2000} placeholder="Type your question" />
        </label>
        <button className="button" type="submit">Copy and open Messenger</button>
        <p className="messenger-steps">We copy your message and open the official SVIS chat. Paste it there and press send.</p>
        <div aria-live="polite" aria-atomic="true" className={status ? "inquiry-result" : ""}>
          {status && <p>{status}</p>}
        </div>
        {draft && (
          <div className="message-preview">
            <label>
              Prepared message
              <textarea value={draft} readOnly rows={6} onFocus={e => e.currentTarget.select()} />
            </label>
            <a className="button messenger-primary" href={messengerUrl} target="_blank" rel="noopener noreferrer">Open Messenger</a>
          </div>
        )}
      </form>
      <p className="messenger-hint">Prefer to type it yourself? <a className="text-link" href={messengerUrl} target="_blank" rel="noopener noreferrer">Open the chat</a>. No Messenger? <a className="text-link" href={facebookUrl} target="_blank" rel="noopener noreferrer">Visit the Facebook page</a>, or call or email the school. Read our <Link className="text-link" href="/privacy-policy">privacy policy</Link>.</p>
    </>
  );
}

export function AdmissionsInquiry() { return <InquiryForm kind="admissions" />; }
export function ContactInquiry() { return <InquiryForm kind="contact" />; }
