"use strict";
"use client";

import React, { useState, useEffect } from "react";
import { 
  CreditCard, 
  Cpu, 
  Plus, 
  RotateCcw, 
  Sparkles,
  ArrowRight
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
  const [activeSection, setActiveSection] = useState<string>("overview");

  useEffect(() => {
    // Initial sync with URL hash if present
    if (typeof window !== "undefined") {
      const currentHash = window.location.hash.replace("#", "");
      if (currentHash && ["overview", "architecture", "budgets", "ledger"].includes(currentHash)) {
        setActiveSection(currentHash);
      }
    }

    const handleScroll = () => {
      const sections = ["ledger", "budgets", "architecture", "overview"];
      const scrollPos = window.scrollY + 140; // account for navbar + margin
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          if (scrollPos >= top) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      const navHeader = document.querySelector("header");
      const navHeight = navHeader ? navHeader.offsetHeight : 68;
      const gap = 24; // 24px clean black breathing margin below navbar
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = Math.max(0, elementPosition - navHeight - gap);

      window.scrollTo({
        top: id === "overview" && window.scrollY < 200 ? 0 : offsetPosition,
        behavior: "smooth",
      });
      window.history.pushState(null, "", `#${id}`);
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-black/85 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 py-3.5">
          {/* Brand Logo & Logotype (Woday Squircle Treatment) */}
          <div className="flex items-center space-x-3.5">
            <div className="h-9 w-9 rounded-[10px] bg-gradient-to-b from-neutral-800 to-neutral-950 flex items-center justify-center border border-white/20 shadow-md">
              <CreditCard className="h-4 w-4 text-white" />
            </div>
            <div className="flex items-center space-x-2.5">
              <span className="font-bold text-lg text-white tracking-tight">
                SpendFlow
              </span>
              <span className="text-[10px] font-medium tracking-wide uppercase px-2.5 py-0.5 rounded-full bg-white/[0.08] text-neutral-300 border border-white/[0.12]">
                Volopay Edition
              </span>
            </div>
          </div>

          {/* Center Navigation Links (Woday Style) */}
          <nav className="hidden lg:flex items-center space-x-8 text-xs font-medium">
            <a
              href="#overview"
              onClick={(e) => handleNavClick(e, "overview")}
              className={`transition ${
                activeSection === "overview" ? "text-white" : "text-neutral-400 hover:text-white"
              }`}
            >
              Overview
            </a>
            <a
              href="#architecture"
              onClick={(e) => handleNavClick(e, "architecture")}
              className={`transition ${
                activeSection === "architecture" ? "text-white" : "text-neutral-400 hover:text-white"
              }`}
            >
              Zero-AI Engine
            </a>
            <a
              href="#budgets"
              onClick={(e) => handleNavClick(e, "budgets")}
              className={`transition ${
                activeSection === "budgets" ? "text-white" : "text-neutral-400 hover:text-white"
              }`}
            >
              Budgets
            </a>
            <a
              href="#ledger"
              onClick={(e) => handleNavClick(e, "ledger")}
              className={`transition ${
                activeSection === "ledger" ? "text-white" : "text-neutral-400 hover:text-white"
              }`}
            >
              Ledger
            </a>
          </nav>

          {/* Action Controls (Woday Pill CTAs) */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* Live MCP Ready Pill */}
            <div className="hidden md:flex items-center space-x-2 px-3 py-1.5 rounded-full bg-white/[0.05] border border-white/[0.08] text-xs text-neutral-300">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-[11px] font-medium">MCP Active</span>
            </div>

            {/* Test Prompt / Simulator Pill */}
            <button
              onClick={onOpenSimulate}
              className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium bg-white/[0.06] text-neutral-200 border border-white/[0.12] hover:bg-white/[0.12] hover:border-white/20 transition active:scale-95"
              title="Simulate Claude calling the MCP tool with sample prompts"
            >
              <Sparkles className="h-3 w-3 text-neutral-300" />
              <span>Simulate</span>
            </button>

            {/* Connect Claude Pill */}
            <button
              onClick={onOpenClaudeSetup}
              className="hidden sm:inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium bg-white/[0.06] text-neutral-200 border border-white/[0.12] hover:bg-white/[0.12] hover:border-white/20 transition active:scale-95"
            >
              <Cpu className="h-3 w-3 text-neutral-300" />
              <span>Connect Claude</span>
            </button>

            {/* Reset Data */}
            <button
              onClick={onResetData}
              disabled={isResetting}
              className="p-2 rounded-full text-neutral-400 hover:text-white hover:bg-white/[0.08] transition"
              title="Reset Demo Data"
            >
              <RotateCcw className={`h-3.5 w-3.5 ${isResetting ? "animate-spin" : ""}`} />
            </button>

            {/* Woday Signature Pill CTA */}
            <button
              onClick={onNewRequest}
              className="inline-flex items-center space-x-1.5 px-4 sm:px-5 py-2 rounded-full text-xs font-bold bg-white text-black hover:bg-neutral-200 shadow-md shadow-white/10 transition active:scale-95"
            >
              <Plus className="h-3.5 w-3.5 stroke-[2.5]" />
              <span>New Request</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
