"use strict";
"use client";

import React from "react";
import { DashboardStats } from "@/types";
import { 
  DollarSign, 
  Store, 
  Clock, 
  PieChart, 
  TrendingUp,
  ArrowUpRight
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
            className="h-32 rounded-[24px] bg-neutral-900/50 border border-white/[0.06] animate-pulse"
          />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* 1. Monthly Run Rate */}
      <div className="p-6 rounded-[24px] bg-[#0c0c0c] border border-white/[0.08] hover:border-white/[0.18] transition-all duration-300 relative overflow-hidden group">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium uppercase tracking-wider text-[#757575]">
            Monthly Run Rate
          </span>
          <div className="p-2 rounded-full bg-white/[0.06] text-neutral-300 border border-white/[0.08]">
            <DollarSign className="h-3.5 w-3.5" />
          </div>
        </div>
        <div className="mt-4">
          <div className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            ${stats.totalMonthlySpend.toLocaleString()}
          </div>
          <div className="mt-2 flex items-center space-x-1.5 text-xs text-[#757575]">
            <TrendingUp className="h-3 w-3 text-emerald-400" />
            <span className="text-emerald-400 font-medium">
              ${stats.annualRunRate.toLocaleString()}
            </span>
            <span>annualized burn</span>
          </div>
        </div>
      </div>

      {/* 2. Active Vendors */}
      <div className="p-6 rounded-[24px] bg-[#0c0c0c] border border-white/[0.08] hover:border-white/[0.18] transition-all duration-300 relative overflow-hidden group">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium uppercase tracking-wider text-[#757575]">
            Active Subscriptions
          </span>
          <div className="p-2 rounded-full bg-white/[0.06] text-neutral-300 border border-white/[0.08]">
            <Store className="h-3.5 w-3.5" />
          </div>
        </div>
        <div className="mt-4">
          <div className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            {stats.activeVendorsCount}
          </div>
          <div className="mt-2 text-xs text-[#757575]">
            SaaS tools & cloud services
          </div>
        </div>
      </div>

      {/* 3. Pending Approvals */}
      <div className="p-6 rounded-[24px] bg-[#0c0c0c] border border-white/[0.08] hover:border-white/[0.18] transition-all duration-300 relative overflow-hidden group">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium uppercase tracking-wider text-[#757575]">
            Pending Approvals
          </span>
          <div className={`p-2 rounded-full border ${
            stats.pendingApprovalsCount > 0
              ? "bg-amber-500/10 text-amber-400 border-amber-500/20"
              : "bg-white/[0.06] text-neutral-400 border-white/[0.08]"
          }`}>
            <Clock className="h-3.5 w-3.5" />
          </div>
        </div>
        <div className="mt-4">
          <div className="flex items-baseline space-x-2.5">
            <span className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              {stats.pendingApprovalsCount}
            </span>
            {stats.pendingApprovalsCount > 0 && (
              <span className="inline-flex items-center text-[10px] font-semibold text-amber-300 bg-amber-500/10 px-2.5 py-0.5 rounded-full border border-amber-500/25">
                Review needed
              </span>
            )}
          </div>
          <div className="mt-2 text-xs text-[#757575]">
            Awaiting finance team sign-off
          </div>
        </div>
      </div>

      {/* 4. Budget Utilization */}
      <div className="p-6 rounded-[24px] bg-[#0c0c0c] border border-white/[0.08] hover:border-white/[0.18] transition-all duration-300 relative overflow-hidden group">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium uppercase tracking-wider text-[#757575]">
            Budget Utilization
          </span>
          <div className="p-2 rounded-full bg-white/[0.06] text-neutral-300 border border-white/[0.08]">
            <PieChart className="h-3.5 w-3.5" />
          </div>
        </div>
        <div className="mt-4">
          <div className="flex items-baseline justify-between">
            <span className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              {stats.budgetUtilizationPercentage}%
            </span>
            <span className="text-xs text-[#757575]">
              of ${stats.totalMonthlyBudget.toLocaleString()}/mo
            </span>
          </div>
          <div className="mt-3 w-full bg-neutral-800 rounded-full h-1.5 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                stats.budgetUtilizationPercentage > 90
                  ? "bg-rose-500"
                  : stats.budgetUtilizationPercentage > 75
                  ? "bg-amber-400"
                  : "bg-white"
              }`}
              style={{ width: `${Math.min(stats.budgetUtilizationPercentage, 100)}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
