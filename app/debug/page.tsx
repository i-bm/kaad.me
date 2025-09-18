"use client";

import { CSRFDebug } from '@/components/CSRFDebug';

export default function DebugPage() {
  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Authentication Debug</h1>
        <CSRFDebug />
      </div>
    </div>
  );
}
