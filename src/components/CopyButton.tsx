import { useState } from "react";

type CopyButtonProps = {
  value: string;
};

export function CopyButton({ value }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button className={copied ? "copy-btn is-copied" : "copy-btn"} type="button" aria-label={`Copy ${value}`} onClick={copy}>
      {copied ? "Copied" : "Copy"}
    </button>
  );
}
