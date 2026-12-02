"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, Copy, Mail, Send } from "lucide-react";
import { track } from "@vercel/analytics";
import { Button } from "@/components/ui/Button";
import { ButtonLink } from "@/components/ui/ButtonLink";

interface ContactFormProps {
  email: string;
  subjects: string[];
}

const EMPTY_FORM = { name: "", company: "", subject: "", message: "" };
const MESSAGE_MAX = 2000;
const SUBJECTS_ID = "contact-subjects";
const MESSAGE_COUNT_ID = "contact-message-count";

const fieldStyles =
  "w-full rounded-chip border border-field-border bg-page px-3.5 py-3 text-[1rem] text-ink placeholder:text-faint transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/40";

function buildDraftBody(data: typeof EMPTY_FORM): string {
  const name = data.name.trim();
  const company = data.company.trim();
  const message = data.message.trim();

  const heading = [
    name ? `Name: ${name}` : null,
    company ? `Organization: ${company}` : null,
  ]
    .filter((line): line is string => line !== null)
    .join("\r\n");

  return [heading, message].filter(Boolean).join("\r\n\r\n");
}

/**
 * Writes an email draft from the form and hands it to the visitor's mail app,
 * with a one-click clipboard copy fallback for browser-webmail users.
 * Nothing is transmitted from this page.
 */
export function ContactForm({ email, subjects }: ContactFormProps) {
  const [draftHref, setDraftHref] = useState<string | null>(null);
  const [draftBody, setDraftBody] = useState("");
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [announcement, setAnnouncement] = useState("");
  const draftHeadingRef = useRef<HTMLHeadingElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimer.current) clearTimeout(copyTimer.current);
    };
  }, []);

  // The form is replaced by the confirmation, so move focus to its heading
  // rather than leaving it on a button that no longer exists.
  useEffect(() => {
    if (draftHref) draftHeadingRef.current?.focus();
  }, [draftHref]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Every field is optional so visitors can also open a blank addressed draft.
    const body = buildDraftBody(formData);
    const trimmedSubject = formData.subject.trim();
    const subjectParam = trimmedSubject
      ? `subject=${encodeURIComponent(trimmedSubject)}&`
      : "";

    const mailto = `mailto:${email}?${subjectParam}body=${encodeURIComponent(
      body
    )}`;

    setDraftBody(body);
    setDraftHref(mailto);
    setCopied(false);
    setAnnouncement("Email draft prepared.");
    track("Contact Draft Opened", {
      hasPresetSubject: subjects.includes(trimmedSubject),
    });
    window.location.href = mailto;
  };

  const handleCopyMessage = async () => {
    const trimmedSubject = formData.subject.trim();
    const text = [
      email ? `To: ${email}` : null,
      trimmedSubject ? `Subject: ${trimmedSubject}` : null,
      draftBody || buildDraftBody(formData),
    ]
      .filter(Boolean)
      .join("\n\n");

    if (!text) return;

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setAnnouncement("Message copied to clipboard.");
      track("Contact Message Copied");
      if (copyTimer.current) clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied(false), 2500);
    } catch {
      setAnnouncement("Could not copy automatically. Use the mail link instead.");
    }
  };

  const editDraft = () => {
    setDraftHref(null);
    setCopied(false);
    setAnnouncement("Returned to message form.");
    requestAnimationFrame(() => nameInputRef.current?.focus());
  };

  const clearDraft = () => {
    setDraftHref(null);
    setDraftBody("");
    setCopied(false);
    setFormData(EMPTY_FORM);
    setAnnouncement("Form cleared.");
    requestAnimationFrame(() => nameInputRef.current?.focus());
  };

  return (
    <>
      {/* One live region that is always mounted, so announcements are read. */}
      <p role="status" aria-live="polite" className="sr-only">
        {announcement}
      </p>

      {draftHref ? (
        <div className="mt-6 rounded-chip border border-accent/30 bg-accent/5 p-5">
          <Mail className="h-6 w-6 text-accent" aria-hidden="true" />
          <h4
            ref={draftHeadingRef}
            tabIndex={-1}
            className="mt-3 text-base font-semibold text-ink focus:outline-none"
          >
            Your email draft should open now
          </h4>
          <p className="mt-1.5 text-small text-muted">
            Using webmail or didn&apos;t see a window? Copy the message below, or
            write to{" "}
            <a
              href={`mailto:${email}`}
              className="focus-ring rounded text-accent underline underline-offset-2"
            >
              {email}
            </a>{" "}
            directly.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <ButtonLink
              href={draftHref}
              variant="primary"
              size="sm"
              icon={<Send className="h-4 w-4 text-on-accent" aria-hidden="true" />}
            >
              Open draft again
            </ButtonLink>
            <Button
              variant="outline"
              size="sm"
              onClick={handleCopyMessage}
              icon={
                copied ? (
                  <Check className="h-4 w-4 text-status" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4" aria-hidden="true" />
                )
              }
            >
              {copied ? "Copied message" : "Copy message"}
            </Button>
            <Button variant="outline" size="sm" onClick={editDraft}>
              Edit message
            </Button>
            <Button variant="outline" size="sm" onClick={clearDraft}>
              Start fresh
            </Button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-1.5 block text-small font-medium text-ink"
              >
                Full name
              </label>
              <input
                ref={nameInputRef}
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Jane Doe"
                className={fieldStyles}
              />
            </div>
            <div>
              <label
                htmlFor="contact-company"
                className="mb-1.5 block text-small font-medium text-ink"
              >
                Organization
              </label>
              <input
                id="contact-company"
                name="organization"
                type="text"
                autoComplete="organization"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                placeholder="Organization name"
                className={fieldStyles}
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-subject"
              className="mb-1.5 block text-small font-medium text-ink"
            >
              Subject
            </label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              autoComplete="off"
              list={SUBJECTS_ID}
              value={formData.subject}
              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              placeholder="Role opportunity…"
              className={fieldStyles}
            />
            <datalist id={SUBJECTS_ID}>
              {subjects.map((subject) => (
                <option key={subject} value={subject} />
              ))}
            </datalist>
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="mb-1.5 block text-small font-medium text-ink"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              maxLength={MESSAGE_MAX}
              autoComplete="off"
              aria-describedby={MESSAGE_COUNT_ID}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Team, technical scope, and what you are hiring for…"
              className={fieldStyles}
            />
            <p id={MESSAGE_COUNT_ID} className="meta mt-1.5">
              {formData.message.length} / {MESSAGE_MAX}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Button
              type="submit"
              variant="primary"
              size="md"
              className="w-full sm:w-auto"
              icon={<Send className="h-4 w-4 text-on-accent" aria-hidden="true" />}
            >
              Open email draft
            </Button>
            {formData.message.trim() && (
              <Button
                type="button"
                variant="outline"
                size="md"
                onClick={handleCopyMessage}
                className="w-full sm:w-auto"
                icon={
                  copied ? (
                    <Check className="h-4 w-4 text-status" aria-hidden="true" />
                  ) : (
                    <Copy className="h-4 w-4" aria-hidden="true" />
                  )
                }
              >
                {copied ? "Copied message" : "Copy message"}
              </Button>
            )}
          </div>
        </form>
      )}
    </>
  );
}
