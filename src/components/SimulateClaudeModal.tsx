"use strict";
"use client";

import React, { useState } from "react";
import { X, Sparkles, Send, CheckCircle2, ArrowRight, Bot } from "lucide-react";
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
      // Post to the actual SpendFlow API endpoint as source claude_mcp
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-xl bg-gray-900 border border-gray-800 rounded-2xl shadow-2xl overflow-hidden my-8">
        {/* Header */}
        <div className="p-5 border-b border-gray-800 flex items-center justify-between bg-gray-950/80">
          <div className="flex items-center space-x-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center text-white shadow">
              <Bot className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white flex items-center space-x-2">
                <span>Claude MCP Simulator</span>
                <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full bg-purple-950 text-purple-300 border border-purple-800">
                  Instant Test
                </span>
              </h3>
              <p className="text-xs text-gray-400">
                Experience how Claude parses messy human requests into live structured spend
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800 transition"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4 text-xs">
          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-2">
              Select Sample Prompt Scenario:
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {PRESET_PROMPTS.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSelectPreset(idx)}
                  className={`p-2.5 rounded-xl text-left border transition ${
                    selectedPreset === idx
                      ? "bg-purple-950/60 border-purple-500 text-purple-200 ring-1 ring-purple-500/40"
                      : "bg-gray-950 text-gray-400 border-gray-800 hover:border-gray-700"
                  }`}
                >
                  <div className="font-semibold text-white">{p.title}</div>
                  <div className="text-[10px] text-gray-400 mt-0.5 truncate">
                    ${p.parsed.amount}/{p.parsed.frequency}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1">
              Natural Language Prompt (what user types in Claude):
            </label>
            <div className="p-3 rounded-xl bg-gray-950 border border-gray-800 text-gray-200 font-mono text-xs leading-relaxed">
              "{customPrompt}"
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-gray-950/80 border border-gray-800 space-y-2">
            <div className="flex items-center space-x-1.5 text-indigo-400 font-semibold text-[11px] uppercase tracking-wider">
              <Sparkles className="h-3.5 w-3.5" />
              <span>What Claude MCP Structures (Zero AI cost to app)</span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-gray-300 text-[11px]">
              <div>• Vendor: <strong className="text-white">{PRESET_PROMPTS[selectedPreset].parsed.vendorName}</strong></div>
              <div>• Cost: <strong className="text-white">${PRESET_PROMPTS[selectedPreset].parsed.amount}</strong></div>
              <div>• Dept: <strong className="text-white">{PRESET_PROMPTS[selectedPreset].parsed.department}</strong></div>
              <div>• Owner: <strong className="text-white">{PRESET_PROMPTS[selectedPreset].parsed.owner}</strong></div>
            </div>
          </div>

          {successResult && (
            <div className="p-3.5 rounded-xl bg-emerald-950/60 border border-emerald-800/80 text-emerald-200 space-y-1 animate-fade-in">
              <div className="flex items-center space-x-2 font-semibold text-xs">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                <span>Successfully created in SpendFlow! (ID: #{successResult.id})</span>
              </div>
              <p className="text-[11px] text-emerald-300/80">
                The record has landed on the live dashboard and is pending finance approval. You can close this modal and edit it!
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-800 flex items-center justify-between bg-gray-950/60">
          <span className="text-[11px] text-gray-400">
            Calls live <code>/api/requests</code> via MCP schema
          </span>

          <div className="flex items-center space-x-2">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-medium text-gray-400 hover:text-white bg-gray-800/80 hover:bg-gray-800 transition"
            >
              Close
            </button>
            <button
              onClick={handleSimulate}
              disabled={isProcessing}
              className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 shadow-md shadow-indigo-600/30 transition"
            >
              <Send className="h-3.5 w-3.5" />
              <span>{isProcessing ? "Sending via MCP..." : "Simulate Claude Call"}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
