"use strict";
"use client";

import React, { useState } from "react";
import { 
  X, 
  Copy, 
  Check, 
  Terminal, 
  Sparkles, 
  ArrowRight,
  ShieldCheck,
  Cpu
} from "lucide-react";

interface ClaudeSetupModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ClaudeSetupModal({ isOpen, onClose }: ClaudeSetupModalProps) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const configSnippet = `{
  "mcpServers": {
    "spendflow": {
      "command": "node",
      "args": ["${typeof window !== "undefined" ? window.location.origin : "http://localhost:3000"}/mcp-server.js"]
    }
  }
}`;

  const copyConfig = () => {
    navigator.clipboard.writeText(configSnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-gray-900 border border-gray-800 rounded-2xl shadow-2xl overflow-hidden my-8">
        {/* Header */}
        <div className="p-5 border-b border-gray-800 flex items-center justify-between bg-gray-950/80">
          <div className="flex items-center space-x-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center text-white shadow">
              <Cpu className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white flex items-center space-x-2">
                <span>Connect Claude via MCP</span>
                <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800">
                  Zero AI Cost
                </span>
              </h3>
              <p className="text-xs text-gray-400">
                Claude does all the reasoning & extraction. SpendFlow keeps it live and persistent.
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
        <div className="p-6 space-y-5 text-xs max-h-[75vh] overflow-y-auto">
          {/* Key Principle Alert */}
          <div className="p-4 rounded-xl bg-indigo-950/40 border border-indigo-900/60 space-y-1.5">
            <div className="flex items-center space-x-2 text-indigo-300 font-semibold">
              <ShieldCheck className="h-4 w-4" />
              <span>Why SpendFlow has \$0 in AI Costs</span>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Your users pay for their own Claude plan. Claude uses the <strong>Model Context Protocol (MCP)</strong> to structure unstructured emails, vendor quotes, and slack chats into live corporate spend requests inside SpendFlow. You pay only for basic hosting.
            </p>
          </div>

          {/* Setup Steps */}
          <div className="space-y-3">
            <h4 className="font-bold text-gray-200 uppercase tracking-wider text-[11px]">
              How to Connect to Claude Desktop (1 Minute)
            </h4>

            <div className="space-y-2">
              <div className="flex items-start space-x-2.5">
                <span className="h-5 w-5 rounded-full bg-gray-800 text-gray-300 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                  1
                </span>
                <p className="text-gray-300">
                  Open your Claude Desktop configuration file:
                  <br />
                  <code className="text-indigo-300 bg-gray-950 px-2 py-0.5 rounded mt-1 inline-block border border-gray-800">
                    ~/Library/Application Support/Claude/claude_desktop_config.json
                  </code>{" "}
                  (macOS) or{" "}
                  <code className="text-indigo-300 bg-gray-950 px-2 py-0.5 rounded mt-1 inline-block border border-gray-800">
                    %APPDATA%\Claude\claude_desktop_config.json
                  </code>{" "}
                  (Windows)
                </p>
              </div>

              <div className="flex items-start space-x-2.5">
                <span className="h-5 w-5 rounded-full bg-gray-800 text-gray-300 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                  2
                </span>
                <div className="w-full">
                  <p className="text-gray-300 mb-1.5">
                    Add the <strong>SpendFlow MCP server</strong> definition:
                  </p>
                  <div className="relative rounded-xl bg-gray-950 border border-gray-800 p-3 font-mono text-[11px] text-gray-200">
                    <button
                      onClick={copyConfig}
                      className="absolute right-2 top-2 p-1.5 rounded-lg bg-gray-800 hover:bg-gray-700 text-gray-300 transition flex items-center space-x-1"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-400" />
                          <span className="text-[10px] text-emerald-400">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span className="text-[10px]">Copy JSON</span>
                        </>
                      )}
                    </button>
                    <pre className="overflow-x-auto pr-20">{configSnippet}</pre>
                  </div>
                </div>
              </div>

              <div className="flex items-start space-x-2.5">
                <span className="h-5 w-5 rounded-full bg-gray-800 text-gray-300 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                  3
                </span>
                <p className="text-gray-300">
                  Restart Claude Desktop. The hammer icon 🔨 will show SpendFlow tools:{" "}
                  <code className="text-purple-300">create_vendor_spend</code>,{" "}
                  <code className="text-purple-300">get_spend_dashboard</code>, and{" "}
                  <code className="text-purple-300">list_spend_requests</code>.
                </p>
              </div>
            </div>
          </div>

          {/* Sample Prompts */}
          <div className="pt-2 border-t border-gray-800 space-y-2">
            <h4 className="font-bold text-gray-200 uppercase tracking-wider text-[11px] flex items-center space-x-1.5">
              <Sparkles className="h-3.5 w-3.5 text-purple-400" />
              <span>Sample Prompts to Test in Claude</span>
            </h4>
            <div className="space-y-2">
              <div className="p-3 rounded-xl bg-gray-950 border border-gray-800/80 text-gray-300 font-mono text-[11px]">
                "Hey Claude, log a new vendor subscription for Datadog: \$2,400/month for Engineering under Alex Chen, renewal on the 15th, spend limit \$3,000."
              </div>
              <div className="p-3 rounded-xl bg-gray-950 border border-gray-800/80 text-gray-300 font-mono text-[11px]">
                "Add a spend approval for Figma Enterprise: \$1,500 monthly for Design department owned by Maya Patel."
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-800 flex justify-end bg-gray-950/60">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 transition"
          >
            Got it, Let's Test
          </button>
        </div>
      </div>
    </div>
  );
}
