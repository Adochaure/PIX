"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Icon } from "pix-icons-lib";
import { haptic } from "./haptics";

type Props = {
  text: string | (() => string | null);
  label: string;
  className: string;
  children?: ReactNode;
  iconFeedback?: boolean;
};

export default function CopyButton({ text, label, className, children, iconFeedback }: Props) {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const timer = useRef<number | undefined>(undefined);
  const request = useRef(0);

  useEffect(() => () => {
    request.current++;
    window.clearTimeout(timer.current);
  }, []);

  async function copy() {
    const id = ++request.current;
    window.clearTimeout(timer.current);
    let value: string | null = null;
    try {
      value = typeof text === "string" ? text : text();
      if (!value) throw new Error("Empty selection");
      await navigator.clipboard.writeText(value);
      if (id !== request.current) return;
      setStatus("success");
      haptic("success");
    } catch {
      if (id !== request.current) return;
      setStatus("error");
      if (value) window.prompt("Select and copy this text", value);
    }
    timer.current = window.setTimeout(() => setStatus("idle"), 1600);
  }

  const message = status === "success" ? "Copied" : status === "error" ? "Copy failed" : "";
  const feedback = (
    <>
      <span className="pix-copy-label" aria-hidden="true">
        {!iconFeedback && children}
        <Icon name="copy" animated={false} className="size-5" />
      </span>
      <span className="pix-copy-result" aria-hidden="true">
        <Icon name={status === "error" ? "alert-circle" : "check"} animated={false} className="size-5" />
        {!iconFeedback && children && message}
      </span>
    </>
  );
  return (
    <button type="button" className={`pix-copy ${className}`} data-state={status} data-icon-feedback={iconFeedback}
      onClick={copy} aria-label={label} title={message || label}>
      {iconFeedback ? <>{children}<span className="relative inline-flex">{feedback}</span></> : feedback}
      <span className="sr-only" role="status" aria-atomic="true">{message}</span>
    </button>
  );
}
