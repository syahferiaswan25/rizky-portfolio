"use client";

import React from "react";
import { DownloadIcon } from "./Icons";

export function PrintCvButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="min-h-[42px] px-5 rounded-full bg-studio-green hover:bg-studio-green-bright text-[#0c1a10] font-semibold text-xs inline-flex items-center gap-2 transition-colors cursor-pointer"
    >
      <DownloadIcon className="w-3.5 h-3.5" />
      <span>Print / Save as PDF</span>
    </button>
  );
}
