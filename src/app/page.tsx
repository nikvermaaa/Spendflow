"use strict";
"use client";

import React, { useState, useEffect, useCallback } from "react";
import { SpendRequest, DashboardStats, DepartmentBudget, RequestStatus } from "@/types";
import { Navbar } from "@/components/Navbar";
import { StatsCards } from "@/components/StatsCards";
import { BudgetHealth } from "@/components/BudgetHealth";
import { RequestTable } from "@/components/RequestTable";
import { EditRequestModal } from "@/components/EditRequestModal";
import { NewRequestModal } from "@/components/NewRequestModal";
import { ClaudeSetupModal } from "@/components/ClaudeSetupModal";
import { SimulateClaudeModal } from "@/components/SimulateClaudeModal";
import { 
  Sparkles, 
  ArrowRight, 
  ShieldCheck, 
  Check, 
  Cpu, 
  Database, 
  UserCheck, 
  DollarSign,
  Layers,
  Star
} from "lucide-react";

export default function DashboardPage() {
  const [requests, setRequests] = useState<SpendRequest[]>([]);
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [budgets, setBudgets] = useState<DepartmentBudget[]>([]);
  const [loading, setLoading] = useState(true);
  const [isResetting, setIsResetting] = useState(false);
  const [selectedDepartment, setSelectedDepartment] = useState("");

  // Modals
  const [activeEditRequest, setActiveEditRequest] = useState<SpendRequest | null>(null);
  const [isNewRequestOpen, setIsNewRequestOpen] = useState(false);
  const [isClaudeSetupOpen, setIsClaudeSetupOpen] = useState(false);
  const [isSimulateOpen, setIsSimulateOpen] = useState(false);

  // Fetch all dashboard data
  const fetchData = useCallback(async (isInitial = false) => {
    if (isInitial) setLoading(true);
    try {
      const [requestsRes, statsRes, budgetsRes] = await Promise.all([
        fetch("/api/requests", { cache: "no-store" }),
        fetch("/api/stats", { cache: "no-store" }),
        fetch("/api/departments", { cache: "no-store" }),
      ]);

      const [requestsData, statsData, budgetsData] = await Promise.all([
        requestsRes.json(),
        statsRes.json(),
        budgetsRes.json(),
      ]);

      if (requestsData.success) setRequests(requestsData.data);
      if (statsData.success) setStats(statsData.data);
      if (budgetsData.success) setBudgets(budgetsData.data);
    } catch (err) {
      console.error("Failed to load SpendFlow data:", err);
    } finally {
      if (isInitial) setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData(true);
    // Poll every 8 seconds so requests created by Claude Desktop MCP appear live!
    const interval = setInterval(() => {
      fetchData(false);
    }, 8000);
    return () => clearInterval(interval);
  }, [fetchData]);

  // Quick status change
  const handleQuickStatusChange = async (id: string, newStatus: RequestStatus) => {
    try {
      const res = await fetch(`/api/requests/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: newStatus,
          actor: "Finance Admin (Quick Action)",
        }),
      });
      if (res.ok) {
        await fetchData(false);
      }
    } catch (err) {
      console.error("Failed to update status:", err);
    }
  };

  // Save detailed edit
  const handleSaveEdit = async (
    id: string,
    updates: Partial<SpendRequest>,
    notes?: string
  ) => {
    const res = await fetch(`/api/requests/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...updates,
        actor: "Finance Admin",
        notes,
      }),
    });
    if (res.ok) {
      await fetchData(false);
    }
  };

  // Delete request
  const handleDeleteRequest = async (id: string) => {
    const res = await fetch(`/api/requests/${id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      await fetchData(false);
    }
  };

  // Create manual request
  const handleCreateRequest = async (data: any) => {
    const res = await fetch("/api/requests", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (res.ok) {
      await fetchData(false);
    }
  };

  // Reset demo state
  const handleResetData = async () => {
    if (!confirm("Reset SpendFlow to standard demo state?")) return;
    setIsResetting(true);
    try {
      await fetch("/api/seed", { method: "POST" });
      await fetchData(true);
    } finally {
      setIsResetting(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col font-sans selection:bg-white selection:text-black">
      {/* Top Navigation */}
      <Navbar
        onNewRequest={() => setIsNewRequestOpen(true)}
        onOpenClaudeSetup={() => setIsClaudeSetupOpen(true)}
        onOpenSimulate={() => setIsSimulateOpen(true)}
        onResetData={handleResetData}
        isResetting={isResetting}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
        {/* =========================================================================
            1. HERO SECTION (Woday Typography & Aesthetic)
           ========================================================================= */}
        <section className="text-center py-6 sm:py-12 space-y-6 max-w-4xl mx-auto scroll-mt-24" id="overview">
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/[0.06] border border-white/[0.12] text-xs text-neutral-300">
            <span className="h-1.5 w-1.5 rounded-full bg-white"></span>
            <span>Tasks, Quotes & Budgets. Zero AI token costs.</span>
          </div>

          {/* Large Display Title */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.05]">
            Corporate spend,<br />
            beautifully connected.
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-[#757575] max-w-2xl mx-auto leading-relaxed">
            Employees request software & contracts through Claude. SpendFlow handles persistent department budgets, human approvals, and real-time ledger tracking with <strong className="text-neutral-300 font-semibold">$0 in AI costs</strong>.
          </p>

          {/* Social / Trust Metric Bar */}
          <div className="flex items-center justify-center space-x-2 text-xs text-[#757575] pt-1">
            <div className="flex text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-current" />
              ))}
            </div>
            <span>Built for Volopay Product & Tech Assignment • Runs on Claude MCP</span>
          </div>

          {/* Action CTAs (Woday Pill Buttons) */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
            <button
              onClick={() => setIsSimulateOpen(true)}
              className="inline-flex items-center space-x-2 px-6 py-3 rounded-full text-xs font-bold bg-white text-black hover:bg-neutral-200 shadow-lg shadow-white/10 transition active:scale-95"
            >
              <Sparkles className="h-4 w-4" />
              <span>Simulate Claude MCP Call</span>
            </button>

            <button
              onClick={() => setIsClaudeSetupOpen(true)}
              className="inline-flex items-center space-x-2 px-6 py-3 rounded-full text-xs font-semibold bg-white/[0.08] hover:bg-white/[0.15] text-white border border-white/15 transition active:scale-95"
            >
              <span>Connect Claude Desktop</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </section>

        {/* =========================================================================
            2. FINANCIAL METRICS BENTO CARDS
           ========================================================================= */}
        <section className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#757575]">
              Real-Time Financial Health
            </span>
            <span className="text-xs text-[#757575]">
              Live sync with Model Context Protocol
            </span>
          </div>
          <StatsCards stats={stats} loading={loading} />
        </section>

        {/* =========================================================================
            3. SIGNATURE WODAY HIGH-CONTRAST "ISLAND" CONTAINER (White Section)
           ========================================================================= */}
        <section className="woday-island p-8 sm:p-14 my-10 shadow-2xl relative overflow-hidden scroll-mt-24" id="architecture">
          <div className="max-w-4xl mx-auto space-y-8">
            {/* Header */}
            <div className="text-center space-y-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#757575]">
                One app. Endless possibilities.
              </span>
              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-black leading-tight">
                The Zero-AI Architecture That Scales
              </h2>
              <p className="text-sm sm:text-base text-[#666666] max-w-2xl mx-auto leading-relaxed">
                Most AI SaaS apps pay expensive token bills every time a user chats. We flip the model: your customer pays for Claude, Claude structures everything via MCP, and SpendFlow keeps it live on the internet.
              </p>
            </div>

            {/* Woday-Style Rounded Pill Tags */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
              {[
                "No AI Keys Inside",
                "Client-Side Reasoning",
                "Persistent Web Ledger",
                "Department Guardrails",
                "Human Approval Gate",
                "Audit Trail History",
              ].map((tag, i) => (
                <span
                  key={i}
                  className="px-4 py-2 rounded-full text-xs font-medium bg-[#f5f5f5] text-black border border-neutral-200 shadow-sm"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* 3 Bento Feature Highlights Inside Island */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-4">
              <div className="p-6 rounded-[24px] bg-[#f7f7f7] border border-neutral-200/80 space-y-3">
                <div className="h-10 w-10 rounded-full bg-white flex items-center justify-center border border-neutral-200 shadow-sm">
                  <Cpu className="h-5 w-5 text-black" />
                </div>
                <h3 className="text-base font-bold text-black tracking-tight">
                  1. Claude Does the Thinking
                </h3>
                <p className="text-xs text-[#666666] leading-relaxed">
                  Employees paste messy contracts, PDFs, or requests into Claude. Claude extracts vendor, cost, renewal dates, and spend caps at $0 cost to us.
                </p>
              </div>

              <div className="p-6 rounded-[24px] bg-[#f7f7f7] border border-neutral-200/80 space-y-3">
                <div className="h-10 w-10 rounded-full bg-white flex items-center justify-center border border-neutral-200 shadow-sm">
                  <Database className="h-5 w-5 text-black" />
                </div>
                <h3 className="text-base font-bold text-black tracking-tight">
                  2. SpendFlow Stays Live
                </h3>
                <p className="text-xs text-[#666666] leading-relaxed">
                  Claude has no memory after chat ends. SpendFlow stays live on the internet, enforces $35,000 department budgets, and keeps real records.
                </p>
              </div>

              <div className="p-6 rounded-[24px] bg-[#f7f7f7] border border-neutral-200/80 space-y-3">
                <div className="h-10 w-10 rounded-full bg-white flex items-center justify-center border border-neutral-200 shadow-sm">
                  <UserCheck className="h-5 w-5 text-black" />
                </div>
                <h3 className="text-base font-bold text-black tracking-tight">
                  3. Humans Stay in Control
                </h3>
                <p className="text-xs text-[#666666] leading-relaxed">
                  Finance admins open SpendFlow, inspect what Claude created, adjust spend limits, approve or reject, and track an immutable audit trail.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            4. DEPARTMENT BUDGET GUARDRAILS
           ========================================================================= */}
        <BudgetHealth
          budgets={budgets}
          loading={loading}
          selectedDepartment={selectedDepartment}
          onSelectDepartment={(dept) => setSelectedDepartment(dept)}
        />

        {/* =========================================================================
            5. CORPORATE SPEND LEDGER TABLE
           ========================================================================= */}
        <RequestTable
          requests={requests}
          loading={loading}
          selectedDepartment={selectedDepartment}
          onSelectDepartment={(dept) => setSelectedDepartment(dept)}
          onEditRequest={(req) => setActiveEditRequest(req)}
          onQuickStatusChange={handleQuickStatusChange}
        />
      </main>

      {/* =========================================================================
          FOOTER (Woday Minimalist Monochrome Style)
         ========================================================================= */}
      <footer className="border-t border-white/[0.08] bg-black py-10 text-xs text-[#757575] mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="h-6 w-6 rounded-[6px] bg-neutral-900 border border-white/20 flex items-center justify-center">
              <span className="text-[10px] font-bold text-white">S</span>
            </div>
            <span>
              SpendFlow • Product & Tech Assignment for Volopay • Powered by Claude via MCP
            </span>
          </div>

          <div className="flex items-center space-x-6 text-neutral-400">
            <button
              onClick={() => setIsClaudeSetupOpen(true)}
              className="hover:text-white transition"
            >
              MCP Setup
            </button>
            <button
              onClick={() => setIsSimulateOpen(true)}
              className="hover:text-white transition"
            >
              Simulator
            </button>
            <button
              onClick={handleResetData}
              className="hover:text-white transition"
            >
              Reset Data
            </button>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <EditRequestModal
        request={activeEditRequest}
        onClose={() => setActiveEditRequest(null)}
        onSave={handleSaveEdit}
        onDelete={handleDeleteRequest}
      />

      <NewRequestModal
        isOpen={isNewRequestOpen}
        onClose={() => setIsNewRequestOpen(false)}
        onCreate={handleCreateRequest}
      />

      <ClaudeSetupModal
        isOpen={isClaudeSetupOpen}
        onClose={() => setIsClaudeSetupOpen(false)}
      />

      <SimulateClaudeModal
        isOpen={isSimulateOpen}
        onClose={() => setIsSimulateOpen(false)}
        onSimulationSuccess={() => fetchData(false)}
      />
    </div>
  );
}
