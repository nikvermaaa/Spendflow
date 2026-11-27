"use strict";
"use client";

import React, { useState } from "react";
import { X, Sparkles, Send, CheckCircle2, Bot } from "lucide-react";
import { SpendRequest } from "@/types";

interface SimulateClaudeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSimulationSuccess: () => void;
}

const PRESET_PROMPTS = [
  {
    title: "DevOps Monitoring (Datadog)",
    prompt:
      "Hey Claude, log a new subscription for Datadog: $2,400 monthly for Engineering under Alex Chen, renewal on the 15th, spend limit $3,000 for APM and logs.",
    parsed: {
      vendorName: "Datadog",
      amount: 2400,
      frequency: "monthly",
      department: "Engineering",
      owner: "Alex Chen",
      spendLimit: 3000,
      renewalDate: "2026-12-15",
      category: "Developer Tools",
      description: "APM and log management for production kubernetes clusters",
    },
  },
  {
    title: "Design System (Figma Enterprise)",
    prompt:
      "Procure 25 Figma Enterprise seats for Design team: $1,500/month owned by Maya Patel, renewal Dec 10, spend limit $1,800.",
    parsed: {
      vendorName: "Figma Enterprise",
      amount: 1500,
      frequency: "monthly",
      department: "Design",
      owner: "Maya Patel",
      spendLimit: 1800,
      renewalDate: "2026-12-10",
      category: "Design & Creative",
      description: "25 editor seats for product and design systems",
    },
  },
  {
    title: "Data Warehouse (Snowflake)",
    prompt:
      "We need approval for Snowflake compute credits: $3,800 monthly for Engineering under Sarah Miller, monthly renewal on 1st.",
    parsed: {
      vendorName: "Snowflake Cloud",
      amount: 3800,
      frequency: "monthly",
      department: "Engineering",
      owner: "Sarah Miller",
      spendLimit: 4500,
      renewalDate: "2026-12-01",
      category: "Infrastructure",
      description: "Analytics data warehouse and ETL pipeline compute",
    },
  },
];

export function SimulateClaudeModal({
  isOpen,
  onClose,
  onSimulationSuccess,
}: SimulateClaudeModalProps) {
  if (!isOpen) return null;

  const [selectedPreset, setSelectedPreset] = useState(0);
  const [customPrompt, setCustomPrompt] = useState(PRESET_PROMPTS[0].prompt);
  const [isProcessing, setIsProcessing] = useState(false);
  const [successResult, setSuccessResult] = useState<SpendRequest | null>(null);

  const handleSelectPreset = (idx: number) => {
    setSelectedPreset(idx);
    setCustomPrompt(PRESET_PROMPTS[idx].prompt);
    setSuccessResult(null);
  };

  const handleSimulate = async () => {
    setIsProcessing(true);
    setSuccessResult(null);

    try {
      const preset = PRESET_PROMPTS[selectedPreset];
      const res = await fetch("/api/requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...preset.parsed,
          source: "claude_mcp",
          actor: "Claude Assistant (Simulated MCP)",
          notes: `Parsed prompt: "${customPrompt}"`,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setSuccessResult(data.data);
        onSimulationSuccess();
      }
    } catch (err) {
      console.error("Simulation failed:", err);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-xl bg-[#0d0d0d] border border-white/10 rounded-[30px] shadow-2xl overflow-hidden my-8">
        {/* Header */}
        <div className="p-6 border-b border-white/[0.08] flex items-center justify-between bg-black/50">
          <div className="flex items-center space-x-3.5">
            <div className="h-10 w-10 rounded-[12px] bg-gradient-to-b from-neutral-800 to-neutral-950 flex items-center justify-center text-white border border-white/20 shadow">
              <Bot className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white tracking-tight flex items-center space-x-2">
                <span>Claude MCP Simulator</span>
                <span className="text-[10px] font-semibold uppercase px-2.5 py-0.5 rounded-full bg-white/[0.08] text-white border border-white/15">
                  Instant Test
                </span>
              </h3>
              <p className="text-xs text-[#757575] mt-0.5">
                Simulate Claude invoking the MCP tool to create a spend request
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-neutral-400 hover:text-white hover:bg-white/[0.08] transition"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4 text-xs">
          <div>
            <label className="block text-xs font-semibold text-neutral-300 mb-2">
              Select Sample Scenario:
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {PRESET_PROMPTS.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSelectPreset(idx)}
                  className={`p-3 rounded-[16px] text-left border transition ${
                    selectedPreset === idx
                      ? "bg-white text-black border-white shadow-md font-semibold"
                      : "bg-black text-[#757575] border-white/10 hover:border-white/20 hover:text-white"
                  }`}
                >
                  <div className="text-xs tracking-tight">{p.title}</div>
                  <div className="text-[10px] opacity-70 mt-0.5 truncate">
                    ${p.parsed.amount}/{p.parsed.frequency}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
              Natural Language Prompt (what user types in Claude):
            </label>
            <div className="p-3.5 rounded-[16px] bg-black border border-white/10 text-white font-mono text-xs leading-relaxed">
              "{customPrompt}"
            </div>
          </div>

          <div className="p-4 rounded-[18px] bg-black border border-white/[0.08] space-y-2">
            <div className="flex items-center space-x-1.5 text-neutral-400 font-semibold text-[11px] uppercase tracking-wider">
              <Sparkles className="h-3 w-3 text-white" />
              <span>What Claude Structures via MCP ($0 AI cost to app)</span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-[#888888] text-[11px]">
              <div>• Vendor: <strong className="text-white">{PRESET_PROMPTS[selectedPreset].parsed.vendorName}</strong></div>
              <div>• Cost: <strong className="text-white">${PRESET_PROMPTS[selectedPreset].parsed.amount}</strong></div>
              <div>• Dept: <strong className="text-white">{PRESET_PROMPTS[selectedPreset].parsed.department}</strong></div>
              <div>• Owner: <strong className="text-white">{PRESET_PROMPTS[selectedPreset].parsed.owner}</strong></div>
            </div>
          </div>

          {successResult && (
            <div className="p-4 rounded-[18px] bg-white/[0.06] border border-white/20 text-white space-y-1">
              <div className="flex items-center space-x-2 font-bold text-xs">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                <span>Created in SpendFlow! (ID: #{successResult.id})</span>
              </div>
              <p className="text-[11px] text-[#888888]">
                Landed on the live dashboard. You can close this modal, view it in the ledger, and click Edit & Audit.
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-5 border-t border-white/[0.08] flex items-center justify-between bg-black/50">
          <span className="text-[11px] text-[#757575]">
            Calls <code>/api/requests</code> via MCP schema
          </span>

          <div className="flex items-center space-x-2">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-full text-xs font-medium text-neutral-400 hover:text-white bg-white/[0.06] hover:bg-white/[0.12] transition"
            >
              Close
            </button>
            <button
              onClick={handleSimulate}
              disabled={isProcessing}
              className="inline-flex items-center space-x-1.5 px-5 py-2 rounded-full text-xs font-bold text-black bg-white hover:bg-neutral-200 shadow-md transition active:scale-95"
            >
              <Send className="h-3.5 w-3.5" />
              <span>{isProcessing ? "Processing..." : "Simulate Claude Call"}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
