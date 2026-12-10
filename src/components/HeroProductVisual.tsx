"use client";

import { useState } from "react";
import {
  CheckCircle2,
  FileText,
  GitBranch,
  AlertCircle,
  Sparkles,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

interface SampleRecord {
  id: string;
  unit: string;
  workflow: string;
  status: "Needs Review" | "Synced to ERP" | "Queued";
  aiNote: string;
  citation: string;
  actionLabel: string;
  steps: { label: string; state: "done" | "active" | "pending" }[];
}

const SAMPLE_RECORDS: SampleRecord[] = [
  {
    id: "PO-4082",
    unit: "Central Warehouse",
    workflow: "Supplier Invoice Intake",
    status: "Needs Review",
    aiNote:
      "14 line items extracted from PDF. Unit price on line 6 differs from purchase order by 4.2% — flagged for manager verification before ERP posting.",
    citation: "Source: Sample_Invoice_4082.pdf · Page 2",
    actionLabel: "Approve & Post Draft",
    steps: [
      { label: "Intake", state: "done" },
      { label: "Extraction", state: "done" },
      { label: "Review", state: "active" },
      { label: "ERP Sync", state: "pending" },
    ],
  },
  {
    id: "SRV-1194",
    unit: "Customer Support",
    workflow: "Policy & Warranty Lookup",
    status: "Synced to ERP",
    aiNote:
      "Draft reply prepared using current service terms and equipment serial history. Response logged to ticket after agent sign-off.",
    citation: "Source: Service_Policy_v3.pdf · Sec 4.1",
    actionLabel: "Logged to Ticket",
    steps: [
      { label: "Received", state: "done" },
      { label: "Matched", state: "done" },
      { label: "Reviewed", state: "done" },
      { label: "Reply Sent", state: "done" },
    ],
  },
  {
    id: "LAB-0871",
    unit: "Diagnostics Unit",
    workflow: "Batch Report Summary",
    status: "Queued",
    aiNote:
      "Structured result sheet compiled from 28 completed tests. Awaiting technician verification prior to scheduled client release.",
    citation: "Source: Sample_Batch_0871 · Internal DB",
    actionLabel: "Open Verification Queue",
    steps: [
      { label: "Logged", state: "done" },
      { label: "Drafted", state: "done" },
      { label: "Sign-off", state: "active" },
      { label: "Dispatch", state: "pending" },
    ],
  },
];

export function HeroProductVisual() {
  const [selectedId, setSelectedId] = useState<string>(SAMPLE_RECORDS[0].id);
  const activeRecord =
    SAMPLE_RECORDS.find((r) => r.id === selectedId) ?? SAMPLE_RECORDS[0];

  return (
    <div className="w-full" aria-label="Illustrative business software interface">
      <div className="overflow-hidden rounded-xl border border-white/12 bg-navy-900 shadow-[0_24px_64px_rgba(0,0,0,0.45)]">
        {/* Application Window Bar */}
        <div className="flex items-center justify-between border-b border-white/10 bg-navy-950/70 px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="ml-2 font-mono text-[11px] text-slate-400">
              operations-workspace / live-queue
            </span>
          </div>
          <div className="flex items-center gap-1.5 rounded-full border border-accent-400/25 bg-accent-400/10 px-2.5 py-0.5">
            <span className="status-dot h-1.5 w-1.5 rounded-full bg-accent-400" />
            <span className="font-mono text-[10px] font-medium text-accent-300">
              Automation Active
            </span>
          </div>
        </div>

        {/* Operational Queue Table */}
        <div className="border-b border-white/10 p-4 sm:p-5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium uppercase tracking-[0.1em] text-slate-400">
              Operational Queue
            </p>
            <span className="font-mono text-[11px] text-slate-500">
              Select a workflow
            </span>
          </div>

          <div
            role="tablist"
            aria-label="Sample operational workflows"
            className="mt-3 space-y-2"
          >
            {SAMPLE_RECORDS.map((record) => {
              const selected = record.id === activeRecord.id;
              return (
                <button
                  key={record.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setSelectedId(record.id)}
                  className={`flex w-full items-center justify-between gap-3 rounded-lg border px-3.5 py-2.5 text-left transition-colors ${
                    selected
                      ? "border-accent-400/45 bg-navy-800/90"
                      : "border-white/8 bg-navy-950/40 hover:border-white/15 hover:bg-navy-850/60"
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-medium text-accent-300">
                        {record.id}
                      </span>
                      <span className="text-xs font-medium leading-snug text-paper-50 sm:text-sm">
                        {record.workflow}
                      </span>
                    </div>
                    <p className="mt-0.5 truncate text-[11px] text-slate-400">
                      {record.unit}
                    </p>
                  </div>

                  <span
                    className={`shrink-0 rounded px-2 py-0.5 font-mono text-[10px] font-medium ${
                      record.status === "Synced to ERP"
                        ? "bg-emerald-500/15 text-emerald-300 border border-emerald-400/20"
                        : record.status === "Needs Review"
                          ? "bg-amber-400/15 text-amber-200 border border-amber-400/25"
                          : "bg-sky-400/15 text-sky-200 border border-sky-400/25"
                    }`}
                  >
                    {record.status}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* AI Assistance Panel */}
        <div className="border-b border-white/10 bg-navy-850/65 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Sparkles
                className="h-3.5 w-3.5 text-accent-400"
                aria-hidden="true"
              />
              <span className="text-xs font-semibold text-paper-50">
                AI Assistance &middot; {activeRecord.id}
              </span>
            </div>
            <span className="inline-flex items-center gap-1 rounded border border-white/12 bg-white/5 px-2 py-0.5 text-[10px] font-medium text-slate-300">
              <ShieldCheck className="h-3 w-3 text-accent-400" aria-hidden="true" />
              Role-scoped &amp; reviewable
            </span>
          </div>

          <p className="mt-3 text-xs leading-relaxed text-slate-200 sm:text-[13px]">
            {activeRecord.aiNote}
          </p>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/8">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
              <FileText className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
              {activeRecord.citation}
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-accent-300">
              {activeRecord.actionLabel}
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </span>
          </div>
        </div>

        {/* Automation Pipeline Status */}
        <div className="p-4 sm:p-5">
          <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.1em] text-slate-400">
            <GitBranch className="h-3.5 w-3.5 text-accent-400" aria-hidden="true" />
            Connected Workflow Pipeline
          </div>

          <ol className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {activeRecord.steps.map((step) => (
              <li
                key={step.label}
                className={`rounded-md border px-2.5 py-2 ${
                  step.state === "done"
                    ? "border-emerald-400/20 bg-emerald-500/8"
                    : step.state === "active"
                      ? "border-accent-400/35 bg-accent-400/10"
                      : "border-white/8 bg-navy-950/40"
                }`}
              >
                <div className="flex items-center gap-1.5">
                  {step.state === "done" ? (
                    <CheckCircle2
                      className="h-3.5 w-3.5 shrink-0 text-emerald-400"
                      aria-hidden="true"
                    />
                  ) : step.state === "active" ? (
                    <AlertCircle
                      className="h-3.5 w-3.5 shrink-0 text-accent-400"
                      aria-hidden="true"
                    />
                  ) : (
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full border border-slate-600"
                      aria-hidden="true"
                    />
                  )}
                  <span className="truncate text-[11px] font-medium text-slate-200">
                    {step.label}
                  </span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <p className="mt-2.5 text-right font-mono text-[11px] text-slate-500">
        Illustrative product interface with fictional sample data.
      </p>
    </div>
  );
}
