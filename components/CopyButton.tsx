"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import { CheckIcon, CopyIcon } from "@/components/ui/Icons";

export default function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setFailed(false);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setFailed(true);
      setTimeout(() => setFailed(false), 2000);
    }
  };

  return (
    <Button variant="secondary" size="sm" onClick={copy}>
      {copied ? <CheckIcon /> : <CopyIcon />}
      {copied ? "Copiado" : failed ? "Não foi possível copiar" : "Copiar código"}
    </Button>
  );
}
