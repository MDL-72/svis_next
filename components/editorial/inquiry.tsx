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
    try {
      await navigator.clipboard.writeText(message);
      setStatus("Message copied. Open Messenger, paste it into the chat, then send.");
    } catch {
      setStatus("Your message is ready below. Select and copy it, then open Messenger to send it.");
    }
  }

  return (
    <>
      <a className="button messenger-primary" href={messengerUrl} target="_blank" rel="noopener noreferrer">
        Message SVIS on Messenger
      </a>
      <p className="messenger-hint">Opens the official school chat. You can also prepare a message below. Read our <Link className="text-link" href="/privacy-policy">website privacy policy</Link>.</p>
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
        <button className="button secondary" type="submit">Copy inquiry message</button>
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
      <p className="messenger-hint">Can’t open Messenger? <a className="text-link" href={facebookUrl} target="_blank" rel="noopener noreferrer">Visit the Facebook page</a> or use the school’s published phone and email contacts.</p>
    </>
  );
}

export function AdmissionsInquiry() { return <InquiryForm kind="admissions" />; }
export function ContactInquiry() { return <InquiryForm kind="contact" />; }
