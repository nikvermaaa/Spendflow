"use strict";
"use client";

import React from "react";
import { DepartmentBudget } from "@/types";
import { Layers, AlertTriangle } from "lucide-react";

interface BudgetHealthProps {
  budgets: DepartmentBudget[];
  loading: boolean;
  selectedDepartment?: string;
  onSelectDepartment: (dept: string) => void;
}

export function BudgetHealth({
  budgets,
  loading,
  selectedDepartment,
  onSelectDepartment,
}: BudgetHealthProps) {
  if (loading) {
    return (
      <div className="p-8 rounded-[28px] bg-neutral-900/40 border border-white/[0.06] animate-pulse h-52" />
    );
  }

  return (
    <div className="p-6 sm:p-7 rounded-[28px] bg-[#0c0c0c] border border-white/[0.08] scroll-mt-24" id="budgets">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-6">
        <div>
          <h2 className="text-lg font-bold text-white tracking-tight">
            Department Budget Guardrails
          </h2>
          <p className="text-xs text-[#757575] mt-0.5">
            Real-time monthly caps enforced by SpendFlow as Claude submits spend requests
          </p>
        </div>
        <span className="text-[11px] text-[#757575] hidden sm:block">
          Select any department to filter requests
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {budgets.map((b) => {
          const percentage = Math.round((b.spent / b.monthlyBudget) * 100);
          const isSelected = selectedDepartment === b.department;
          const isOverLimit = percentage >= 100;
          const isWarning = percentage >= 80 && percentage < 100;

          return (
            <button
              key={b.department}
              onClick={() => onSelectDepartment(isSelected ? "" : b.department)}
              className={`p-4 rounded-[20px] border text-left transition-all duration-200 relative overflow-hidden group ${
                isSelected
                  ? "bg-white/[0.08] border-white text-white shadow-lg"
                  : "bg-black/50 border-white/[0.08] hover:border-white/20 hover:bg-white/[0.03]"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white tracking-tight">
                  {b.department}
                </span>
                <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                  isSelected 
                    ? "bg-white text-black"
                    : isOverLimit
                    ? "bg-rose-500/10 text-rose-400 border border-rose-500/20"
                    : isWarning
                    ? "bg-amber-500/10 text-amber-300 border border-amber-500/20"
                    : "bg-white/[0.06] text-neutral-300 border border-white/[0.08]"
                }`}>
                  {percentage}%
                </span>
              </div>

              {/* Progress bar */}
              <div className="mt-3 w-full bg-neutral-800 rounded-full h-1.5 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    isOverLimit
                      ? "bg-rose-500"
                      : isWarning
                      ? "bg-amber-400"
                      : "bg-white"
                  }`}
                  style={{ width: `${Math.min(percentage, 100)}%` }}
                />
              </div>

              <div className="mt-3 flex items-center justify-between text-[11px] text-[#757575]">
                <span>
                  <strong className="text-white font-medium">
                    ${b.spent.toLocaleString()}
                  </strong>{" "}
                  / ${b.monthlyBudget.toLocaleString()}
                </span>
                {isOverLimit ? (
                  <span className="text-rose-400 flex items-center space-x-1 font-semibold">
                    <AlertTriangle className="h-3 w-3 inline" />
                    <span>Over limit</span>
                  </span>
                ) : (
                  <span>${(b.monthlyBudget - b.spent).toLocaleString()} headroom</span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
