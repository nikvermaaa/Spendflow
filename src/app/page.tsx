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
import { Sparkles, ArrowRight, ShieldCheck, RefreshCw } from "lucide-react";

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
        fetch("/api/requests"),
        fetch("/api/stats"),
        fetch("/api/departments"),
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
    <div className="min-h-screen bg-gray-950 text-gray-100 flex flex-col">
      {/* Top Navigation */}
      <Navbar
        onNewRequest={() => setIsNewRequestOpen(true)}
        onOpenClaudeSetup={() => setIsClaudeSetupOpen(true)}
        onOpenSimulate={() => setIsSimulateOpen(true)}
        onResetData={handleResetData}
        isResetting={isResetting}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Banner: Assignment Concept & Architecture */}
        <div className="relative p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-indigo-950/60 via-purple-950/40 to-gray-900 border border-indigo-900/50 shadow-lg overflow-hidden">
          <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-950/80 text-emerald-400 border border-emerald-800">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>Zero AI Cost Inside</span>
                </span>
                <span className="text-xs text-gray-400 font-medium">
                  Volopay Assignment Project
                </span>
              </div>
              <h1 className="text-base sm:text-lg font-bold text-white tracking-tight">
                Conversational Spend Intake Powered by Claude (MCP)
              </h1>
              <p className="text-xs text-gray-300 max-w-3xl leading-relaxed">
                Employees talk to Claude to request software & contracts. Claude structures the data and posts it via <strong>Model Context Protocol (MCP)</strong>. SpendFlow manages budget guardrails, human approvals, and real-time ledger tracking with <strong>\$0 LLM costs</strong>.
              </p>
            </div>

            <div className="flex items-center space-x-2 shrink-0">
              <button
                onClick={() => setIsSimulateOpen(true)}
                className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-purple-200 bg-purple-900/60 hover:bg-purple-800/60 border border-purple-700/60 transition shadow-sm"
              >
                <Sparkles className="h-3.5 w-3.5 text-purple-400" />
                <span>Test Claude MCP Call</span>
              </button>
              <button
                onClick={() => setIsClaudeSetupOpen(true)}
                className="inline-flex items-center space-x-1 px-3 py-2 rounded-xl text-xs font-medium text-gray-300 bg-gray-900 hover:bg-gray-800 border border-gray-700 transition"
              >
                <span>Connect Desktop</span>
                <ArrowRight className="h-3 w-3" />
              </button>
            </div>
          </div>
        </div>

        {/* 1. Core Financial Stats Cards */}
        <StatsCards stats={stats} loading={loading} />

        {/* 2. Department Budget Utilization Meters */}
        <BudgetHealth
          budgets={budgets}
          loading={loading}
          selectedDepartment={selectedDepartment}
          onSelectDepartment={(dept) => setSelectedDepartment(dept)}
        />

        {/* 3. Spend Requests & Vendor Governance Table */}
        <RequestTable
          requests={requests}
          loading={loading}
          selectedDepartment={selectedDepartment}
          onSelectDepartment={(dept) => setSelectedDepartment(dept)}
          onEditRequest={(req) => setActiveEditRequest(req)}
          onQuickStatusChange={handleQuickStatusChange}
        />
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-900 bg-gray-950 py-6 text-xs text-gray-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div>
            SpendFlow • Built for Volopay Product & Tech Assignment • Runs on Claude MCP with \$0 AI Inside
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setIsClaudeSetupOpen(true)}
              className="hover:text-gray-300 transition"
            >
              MCP Setup
            </button>
            <button
              onClick={() => setIsSimulateOpen(true)}
              className="hover:text-gray-300 transition"
            >
              Simulator
            </button>
            <button
              onClick={handleResetData}
              className="hover:text-gray-300 transition"
            >
              Reset Data
            </button>
          </div>
        </div>
      </footer>

      {/* Edit Request Modal */}
      <EditRequestModal
        request={activeEditRequest}
        onClose={() => setActiveEditRequest(null)}
        onSave={handleSaveEdit}
        onDelete={handleDeleteRequest}
      />

      {/* New Request Modal */}
      <NewRequestModal
        isOpen={isNewRequestOpen}
        onClose={() => setIsNewRequestOpen(false)}
        onCreate={handleCreateRequest}
      />

      {/* Claude Desktop Setup Instructions Modal */}
      <ClaudeSetupModal
        isOpen={isClaudeSetupOpen}
        onClose={() => setIsClaudeSetupOpen(false)}
      />

      {/* Simulate Claude MCP Tool Call Modal */}
      <SimulateClaudeModal
        isOpen={isSimulateOpen}
        onClose={() => setIsSimulateOpen(false)}
        onSimulationSuccess={() => fetchData(false)}
      />
    </div>
  );
}
