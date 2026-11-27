"use strict";
"use client";

import React from "react";
import { 
  Building2, 
  Cpu, 
  Plus, 
  RotateCcw, 
  Sparkles,
  ExternalLink,
  ShieldCheck
} from "lucide-react";

interface NavbarProps {
  onNewRequest: () => void;
  onOpenClaudeSetup: () => void;
  onOpenSimulate: () => void;
  onResetData: () => void;
  isResetting: boolean;
}

export function Navbar({
  onNewRequest,
  onOpenClaudeSetup,
  onOpenSimulate,
  onResetData,
  isResetting,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-gray-800 bg-gray-950/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo & Tagline */}
          <div className="flex items-center space-x-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-purple-500 flex items-center justify-center shadow-lg shadow-indigo-500/20 ring-1 ring-white/10">
              <Building2 className="h-5 w-5 text-white" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-bold text-lg text-white tracking-tight">
                  SpendFlow
                </span>
                <span className="text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full bg-indigo-950 text-indigo-400 border border-indigo-800/60">
                  Volopay Edition
                </span>
              </div>
              <p className="text-xs text-gray-400 hidden sm:block">
                Zero-AI-Cost Spend & Vendor Approval Hub • Powered by Claude via MCP
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* Live MCP Status Indicator */}
            <div className="hidden md:flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-gray-900 border border-gray-800 text-xs text-gray-300">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>MCP Protocol Ready</span>
            </div>

            {/* Test Prompt / Simulator */}
            <button
              onClick={onOpenSimulate}
              className="inline-flex items-center space-x-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-purple-950/60 text-purple-300 border border-purple-800/60 hover:bg-purple-900/60 transition shadow-sm"
              title="Simulate Claude calling the MCP tool with sample prompts"
            >
              <Sparkles className="h-3.5 w-3.5 text-purple-400" />
              <span>Simulate Claude</span>
            </button>

            {/* Connect Claude Modal */}
            <button
              onClick={onOpenClaudeSetup}
              className="inline-flex items-center space-x-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-gray-900 text-gray-200 border border-gray-700 hover:bg-gray-800 transition"
            >
              <Cpu className="h-3.5 w-3.5 text-indigo-400" />
              <span>Connect to Claude</span>
            </button>

            {/* Reset Data */}
            <button
              onClick={onResetData}
              disabled={isResetting}
              className="p-2 rounded-lg text-gray-400 hover:text-gray-200 hover:bg-gray-800/80 transition"
              title="Reset Demo Data"
            >
              <RotateCcw className={`h-4 w-4 ${isResetting ? "animate-spin" : ""}`} />
            </button>

            {/* Add Request Button */}
            <button
              onClick={onNewRequest}
              className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-500 shadow-md shadow-indigo-600/30 transition active:scale-95"
            >
              <Plus className="h-4 w-4" />
              <span className="hidden sm:inline">New Request</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
