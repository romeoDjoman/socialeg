'use client';

import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';

interface CopyCitationButtonProps {
  citationText: string;
  className?: string;
}

export function CopyCitationButton({ citationText, className = '' }: CopyCitationButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(citationText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (err) {
      console.error('Échec de copie de la citation', err);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`btn btn-secondary btn-sm flex items-center gap-1.5 text-xs text-[#173F35] border border-[#DDE1DC] hover:border-[#173F35] ${className}`}
      title="Copier la référence juridique officielle"
    >
      {copied ? (
        <>
          <Check className="w-3.5 h-3.5 text-[#13543A]" />
          <span className="text-[#13543A] font-semibold">Référence copiée !</span>
        </>
      ) : (
        <>
          <Copy className="w-3.5 h-3.5" />
          <span>Copier la référence</span>
        </>
      )}
    </button>
  );
}
