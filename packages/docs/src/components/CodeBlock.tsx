"use client";

import React, { useState } from "react";

const CheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-green-500"><polyline points="20 6 9 17 4 12"></polyline></svg>
);

const CopyIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
);

export function CodeBlock({ children, code, language = "tsx" }: { children?: React.ReactNode; code?: string; language?: string }) {
  const [copied, setCopied] = useState(false);
  const codeString = code || (typeof children === "string" ? children : "");

  const copy = () => {
    navigator.clipboard.writeText(codeString);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative my-4 overflow-hidden rounded-lg bg-[#0d1117] p-4 text-left">
      <button
        onClick={copy}
        className="absolute right-4 top-4 z-10 rounded-md p-1.5 text-gray-400 hover:bg-gray-800 transition-colors"
      >
        {copied ? <CheckIcon /> : <CopyIcon />}
      </button>
      <pre className="overflow-x-auto text-sm text-gray-100 font-mono">
        <code className={`language-${language}`}>{codeString}</code>
      </pre>
    </div>
  );
}
