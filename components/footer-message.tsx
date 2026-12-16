"use client";

import { Send } from "lucide-react";
import { type FormEvent, useState } from "react";
import { siteConfig } from "@/site-config";

export function FooterMessage() {
  const [message, setMessage] = useState("");
  function openEmailDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const draft = message.trim();
    if (!draft) return;
    const body = encodeURIComponent(draft.toWellFormed().replace(/\r?\n/g, "\r\n"));
    window.location.href = `mailto:${siteConfig.email}?subject=Digital%20Crib%20message&body=${body}`;
  }

  return (
    <form className="footer-message" onSubmit={openEmailDraft}>
      <div className="footer-message-field">
        <textarea
          aria-label="Your message to Purav"
          placeholder="Have an idea to discuss, a project to work on, or just want to say hi?"
          rows={3}
          maxLength={2000}
          required
          value={message}
          onChange={(event) => setMessage(event.target.value)}
        />
        <button type="submit" aria-label="Open email draft" disabled={!message.trim()}>
          <Send size={17} aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
