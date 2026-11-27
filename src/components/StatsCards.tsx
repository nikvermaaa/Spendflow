"use strict";
"use client";

import React from "react";
import { DashboardStats } from "@/types";
import { 
  DollarSign, 
  Store, 
  Clock, 
  PieChart, 
  ArrowUpRight,
  TrendingUp,
  AlertCircle
} from "lucide-react";

interface StatsCardsProps {
  stats: DashboardStats | null;
  loading: boolean;
}

export function StatsCards({ stats, loading }: StatsCardsProps) {
  if (loading || !stats) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="h-28 rounded-2xl bg-gray-900/60 border border-gray-800 animate-pulse"
          />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* 1. Monthly Run Rate */}
      <div className="p-5 rounded-2xl bg-gray-900/60 border border-gray-800/80 hover:border-gray-700 transition relative overflow-hidden group">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-gray-400">Monthly Run Rate</span>
          <div className="p-2 rounded-xl bg-indigo-950/60 text-indigo-400 border border-indigo-900/40">
            <DollarSign className="h-4 w-4" />
          </div>
        </div>
        <div className="mt-3">
          <div className="text-2xl font-bold text-white tracking-tight">
            ${stats.totalMonthlySpend.toLocaleString()}
          </div>
          <div className="mt-1 flex items-center space-x-1.5 text-xs text-gray-400">
            <TrendingUp className="h-3.5 w-3.5 text-emerald-400" />
            <span className="text-emerald-400 font-medium">
              ${stats.annualRunRate.toLocaleString()}
            </span>
            <span>annualized</span>
          </div>
        </div>
      </div>

      {/* 2. Active Vendors */}
      <div className="p-5 rounded-2xl bg-gray-900/60 border border-gray-800/80 hover:border-gray-700 transition relative overflow-hidden group">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-gray-400">Active Vendors</span>
          <div className="p-2 rounded-xl bg-purple-950/60 text-purple-400 border border-purple-900/40">
            <Store className="h-4 w-4" />
          </div>
        </div>
        <div className="mt-3">
          <div className="text-2xl font-bold text-white tracking-tight">
            {stats.activeVendorsCount}
          </div>
          <div className="mt-1 text-xs text-gray-400">
            SaaS subscriptions & cloud providers
          </div>
        </div>
      </div>

      {/* 3. Pending Approvals */}
      <div className="p-5 rounded-2xl bg-gray-900/60 border border-gray-800/80 hover:border-gray-700 transition relative overflow-hidden group">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-gray-400">Pending Approvals</span>
          <div className={`p-2 rounded-xl border ${
            stats.pendingApprovalsCount > 0
              ? "bg-amber-950/60 text-amber-400 border-amber-900/40"
              : "bg-gray-800/60 text-gray-400 border-gray-700/40"
          }`}>
            <Clock className="h-4 w-4" />
          </div>
        </div>
        <div className="mt-3">
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl font-bold text-white tracking-tight">
              {stats.pendingApprovalsCount}
            </span>
            {stats.pendingApprovalsCount > 0 && (
              <span className="inline-flex items-center text-[11px] font-semibold text-amber-400 bg-amber-950/80 px-2 py-0.5 rounded-full border border-amber-800/50">
                Action required
              </span>
            )}
          </div>
          <div className="mt-1 text-xs text-gray-400">
            Awaiting finance team review
          </div>
        </div>
      </div>

      {/* 4. Budget Utilization */}
      <div className="p-5 rounded-2xl bg-gray-900/60 border border-gray-800/80 hover:border-gray-700 transition relative overflow-hidden group">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-gray-400">Budget Health</span>
          <div className="p-2 rounded-xl bg-emerald-950/60 text-emerald-400 border border-emerald-900/40">
            <PieChart className="h-4 w-4" />
          </div>
        </div>
        <div className="mt-3">
          <div className="flex items-baseline justify-between">
            <span className="text-2xl font-bold text-white tracking-tight">
              {stats.budgetUtilizationPercentage}%
            </span>
            <span className="text-xs text-gray-400">
              of ${stats.totalMonthlyBudget.toLocaleString()}/mo
            </span>
          </div>
          <div className="mt-2 w-full bg-gray-800 rounded-full h-1.5 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                stats.budgetUtilizationPercentage > 90
                  ? "bg-rose-500"
                  : stats.budgetUtilizationPercentage > 75
                  ? "bg-amber-400"
                  : "bg-emerald-400"
              }`}
              style={{ width: `${Math.min(stats.budgetUtilizationPercentage, 100)}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
