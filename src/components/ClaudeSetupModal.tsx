"use strict";
"use client";

import React, { useState } from "react";
import { 
  X, 
  Copy, 
  Check, 
  Sparkles, 
  Cpu,
  Laptop,
  CheckCircle2
} from "lucide-react";

interface ClaudeSetupModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type OperatingSystem = "macos" | "windows" | "linux";

const OS_CONFIGS: Record<
  OperatingSystem,
  {
    name: string;
    path: string;
    exampleScriptPath: string;
    shortcutHint: string;
  }
> = {
  macos: {
    name: "macOS",
    path: "~/Library/Application Support/Claude/claude_desktop_config.json",
    exampleScriptPath: "/Users/username/volo/mcp-server.js",
    shortcutHint: "Press Cmd + Shift + G in Finder to paste the path",
  },
  windows: {
    name: "Windows",
    path: "%APPDATA%\\Claude\\claude_desktop_config.json",
    exampleScriptPath: "C:\\Users\\username\\volo\\mcp-server.js",
    shortcutHint: "Press Win + R, paste %APPDATA%\\Claude, and press Enter",
  },
  linux: {
    name: "Linux",
    path: "~/.config/Claude/claude_desktop_config.json",
    exampleScriptPath: "/home/username/volo/mcp-server.js",
    shortcutHint: "Available in standard ~/.config directory",
  },
};

export function ClaudeSetupModal({ isOpen, onClose }: ClaudeSetupModalProps) {
  const [selectedOS, setSelectedOS] = useState<OperatingSystem>("macos");
  const [copiedConfig, setCopiedConfig] = useState(false);
  const [copiedPath, setCopiedPath] = useState(false);

  if (!isOpen) return null;

  const currentOS = OS_CONFIGS[selectedOS];
  const originUrl = typeof window !== "undefined" ? window.location.origin : "http://localhost:3000";

  const configSnippet = `{
  "mcpServers": {
    "spendflow": {
      "command": "node",
      "args": ["${currentOS.exampleScriptPath}"],
      "env": {
        "SPENDFLOW_URL": "${originUrl}"
      }
    }
  }
}`;

  const copyConfig = () => {
    navigator.clipboard.writeText(configSnippet);
    setCopiedConfig(true);
    setTimeout(() => setCopiedConfig(false), 2000);
  };

  const copyPath = () => {
    navigator.clipboard.writeText(currentOS.path);
    setCopiedPath(true);
    setTimeout(() => setCopiedPath(false), 2000);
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
                Connect your desktop Claude to SpendFlow in under 1 minute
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
        <div className="p-6 space-y-6 text-xs max-h-[75vh] overflow-y-auto">
          {/* OS Selector Toggle Buttons */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-4 rounded-[20px] bg-black border border-white/[0.08]">
            <div className="flex items-center space-x-2 text-white font-medium">
              <Laptop className="h-4 w-4 text-neutral-400" />
              <span>Select Your Operating System:</span>
            </div>

            {/* Segmented Pill Toggle */}
            <div className="inline-flex p-1 rounded-full bg-neutral-900 border border-white/10 self-start sm:self-auto">
              {(["macos", "windows", "linux"] as OperatingSystem[]).map((os) => {
                const isSelected = selectedOS === os;
                return (
                  <button
                    key={os}
                    onClick={() => setSelectedOS(os)}
                    className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 capitalize ${
                      isSelected
                        ? "bg-white text-black shadow-md"
                        : "text-[#757575] hover:text-white"
                    }`}
                  >
                    {os === "macos" ? "macOS" : os === "windows" ? "Windows" : "Linux"}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Setup Steps for Chosen OS */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-white uppercase tracking-wider text-[11px]">
                Setup Instructions for {currentOS.name}
              </h4>
              <span className="text-[11px] text-[#757575]">
                {currentOS.shortcutHint}
              </span>
            </div>

            <div className="space-y-3.5">
              {/* Step 1 */}
              <div className="flex items-start space-x-3 p-4 rounded-[18px] bg-black border border-white/[0.06]">
                <span className="h-5 w-5 rounded-full bg-white text-black flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                  1
                </span>
                <div className="w-full space-y-2">
                  <p className="text-neutral-200 font-medium">
                    Open your Claude Desktop configuration file on {currentOS.name}:
                  </p>
                  <div className="flex items-center justify-between p-2.5 rounded-xl bg-neutral-950 border border-white/10 font-mono text-[11px] text-white">
                    <span className="truncate pr-2">{currentOS.path}</span>
                    <button
                      onClick={copyPath}
                      className="px-2.5 py-1 rounded-lg bg-white/[0.08] hover:bg-white/[0.15] text-neutral-300 hover:text-white transition shrink-0 flex items-center space-x-1 text-[10px]"
                    >
                      {copiedPath ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-400" />
                          <span className="text-emerald-400 font-semibold">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy Path</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Step 2 */}
              <div className="flex items-start space-x-3 p-4 rounded-[18px] bg-black border border-white/[0.06]">
                <span className="h-5 w-5 rounded-full bg-white text-black flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                  2
                </span>
                <div className="w-full space-y-2">
                  <p className="text-neutral-200 font-medium">
                    Add the SpendFlow MCP server definition to the file:
                  </p>
                  <div className="relative rounded-[16px] bg-neutral-950 border border-white/10 p-3.5 font-mono text-[11px] text-white">
                    <button
                      onClick={copyConfig}
                      className="absolute right-2.5 top-2.5 px-3 py-1.5 rounded-full bg-white text-black font-semibold text-[10px] hover:bg-neutral-200 transition flex items-center space-x-1 shadow"
                    >
                      {copiedConfig ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-600" />
                          <span className="text-emerald-700">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy JSON</span>
                        </>
                      )}
                    </button>
                    <pre className="overflow-x-auto pr-24">{configSnippet}</pre>
                  </div>
                  <p className="text-[11px] text-[#757575]">
                    Replace <code>{currentOS.exampleScriptPath}</code> with your actual local path to <code>mcp-server.js</code>.
                  </p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="flex items-start space-x-3 p-4 rounded-[18px] bg-black border border-white/[0.06]">
                <span className="h-5 w-5 rounded-full bg-white text-black flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                  3
                </span>
                <p className="text-neutral-200 font-medium mt-0.5">
                  Restart Claude Desktop. The hammer icon 🔨 in Claude will now display SpendFlow tools (<code>create_vendor_spend</code>, <code>get_spend_dashboard</code>, <code>list_spend_requests</code>).
                </p>
              </div>
            </div>
          </div>

          {/* Sample Prompts */}
          <div className="pt-2 border-t border-white/[0.08] space-y-2.5">
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px] flex items-center space-x-1.5">
              <Sparkles className="h-3.5 w-3.5 text-white" />
              <span>Sample Prompts to Type into Claude</span>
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
            className="px-6 py-2.5 rounded-full text-xs font-bold text-black bg-white hover:bg-neutral-200 transition"
          >
            Got it, Let's Test
          </button>
        </div>
      </div>
    </div>
  );
}
