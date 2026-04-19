"use client";

import React from "react";
import { CodeBlock } from "./CodeBlock";

export function ComponentPreview({
  children,
  code,
}: {
  children: React.ReactNode;
  code: string;
}) {
  return (
    <div className="my-6">
      <div className="rounded-lg border bg-white">
        <div className="flex min-h-[200px] w-full items-center justify-center p-10">
          {children}
        </div>
        <div className="border-t bg-gray-50/50 p-4">
          <CodeBlock code={code} />
        </div>
      </div>
    </div>
  );
}
