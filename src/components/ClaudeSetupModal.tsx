"use strict";
"use client";

import React, { useState } from "react";
import { 
  X, 
  Copy, 
  Check, 
  Sparkles, 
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-[#0d0d0d] border border-white/10 rounded-[30px] shadow-2xl overflow-hidden my-8">
        {/* Header */}
        <div className="p-6 border-b border-white/[0.08] flex items-center justify-between bg-black/50">
          <div className="flex items-center space-x-3.5">
            <div className="h-10 w-10 rounded-[12px] bg-gradient-to-b from-neutral-800 to-neutral-950 flex items-center justify-center text-white border border-white/20 shadow">
              <Cpu className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white tracking-tight flex items-center space-x-2">
                <span>Connect Claude via MCP</span>
                <span className="text-[10px] font-semibold uppercase px-2.5 py-0.5 rounded-full bg-white/[0.08] text-white border border-white/15">
                  Zero AI Cost
                </span>
              </h3>
              <p className="text-xs text-[#757575] mt-0.5">
                Claude does all the reasoning & extraction. SpendFlow keeps it live and persistent.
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
        <div className="p-6 space-y-5 text-xs max-h-[75vh] overflow-y-auto">
          {/* Key Principle Alert */}
          <div className="p-5 rounded-[20px] bg-black border border-white/[0.08] space-y-1.5">
            <div className="flex items-center space-x-2 text-white font-semibold">
              <Sparkles className="h-4 w-4 text-white" />
              <span>The Economic Inversion</span>
            </div>
            <p className="text-[#888888] leading-relaxed">
              Your users pay for their own Claude Pro or Team subscription. Claude connects to SpendFlow via the <strong>Model Context Protocol (MCP)</strong> to structure requests, check limits, and post them live. You pay strictly for hosting.
            </p>
          </div>

          {/* Setup Steps */}
          <div className="space-y-3">
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px]">
              How to Connect to Claude Desktop (1 Minute)
            </h4>

            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <span className="h-5 w-5 rounded-full bg-white text-black flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                  1
                </span>
                <p className="text-neutral-300">
                  Open your Claude Desktop configuration file:
                  <br />
                  <code className="text-white bg-black px-2.5 py-1 rounded-lg mt-1.5 inline-block border border-white/10 font-mono text-[11px]">
                    ~/Library/Application Support/Claude/claude_desktop_config.json
                  </code>
                </p>
              </div>

              <div className="flex items-start space-x-3">
                <span className="h-5 w-5 rounded-full bg-white text-black flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                  2
                </span>
                <div className="w-full">
                  <p className="text-neutral-300 mb-1.5">
                    Add the <strong>SpendFlow MCP server</strong> snippet:
                  </p>
                  <div className="relative rounded-[18px] bg-black border border-white/10 p-3.5 font-mono text-[11px] text-white">
                    <button
                      onClick={copyConfig}
                      className="absolute right-2.5 top-2.5 px-3 py-1.5 rounded-full bg-white text-black font-semibold text-[10px] hover:bg-neutral-200 transition flex items-center space-x-1"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3 w-3" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy Config</span>
                        </>
                      )}
                    </button>
                    <pre className="overflow-x-auto pr-24">{configSnippet}</pre>
                  </div>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <span className="h-5 w-5 rounded-full bg-white text-black flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                  3
                </span>
                <p className="text-neutral-300">
                  Restart Claude Desktop. The hammer icon 🔨 will show SpendFlow tools ready to use.
                </p>
              </div>
            </div>
          </div>

          {/* Sample Prompts */}
          <div className="pt-3 border-t border-white/[0.08] space-y-2.5">
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px]">
              Sample Prompts to Test in Claude
            </h4>
            <div className="space-y-2">
              <div className="p-3.5 rounded-[16px] bg-black border border-white/[0.08] text-neutral-300 font-mono text-[11px]">
                "Hey Claude, log a new vendor subscription for Datadog: $2,400/month for Engineering under Alex Chen, renewal on the 15th, spend limit $3,000."
              </div>
              <div className="p-3.5 rounded-[16px] bg-black border border-white/[0.08] text-neutral-300 font-mono text-[11px]">
                "Add a spend approval for Figma Enterprise: $1,500 monthly for Design department owned by Maya Patel."
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-5 border-t border-white/[0.08] flex justify-end bg-black/50">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-full text-xs font-bold text-black bg-white hover:bg-neutral-200 transition"
          >
            Got it, Let's Test
          </button>
        </div>
      </div>
    </div>
  );
}
