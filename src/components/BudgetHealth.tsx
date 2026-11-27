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
      <div className="p-6 rounded-2xl bg-gray-900/60 border border-gray-800 animate-pulse h-48" />
    );
  }

  return (
    <div className="p-5 rounded-2xl bg-gray-900/60 border border-gray-800/80">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Layers className="h-4 w-4 text-indigo-400" />
          <h2 className="text-sm font-semibold text-white tracking-wide">
            Department Budget Allocations
          </h2>
        </div>
        <span className="text-xs text-gray-400">
          Click any department to filter table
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
              className={`p-3.5 rounded-xl border text-left transition relative overflow-hidden group ${
                isSelected
                  ? "bg-indigo-950/40 border-indigo-500/80 ring-1 ring-indigo-500/30"
                  : "bg-gray-950/40 border-gray-800/80 hover:border-gray-700 hover:bg-gray-800/20"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-gray-200">
                  {b.department}
                </span>
                <span className="text-xs font-medium text-gray-400">
                  {percentage}%
                </span>
              </div>

              {/* Progress bar */}
              <div className="mt-2.5 w-full bg-gray-800/80 rounded-full h-1.5 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    isOverLimit
                      ? "bg-rose-500"
                      : isWarning
                      ? "bg-amber-400"
                      : "bg-indigo-500"
                  }`}
                  style={{ width: `${Math.min(percentage, 100)}%` }}
                />
              </div>

              <div className="mt-2.5 flex items-center justify-between text-[11px] text-gray-400">
                <span>
                  <strong className="text-gray-200 font-medium">
                    ${b.spent.toLocaleString()}
                  </strong>{" "}
                  / ${b.monthlyBudget.toLocaleString()}
                </span>
                {isOverLimit ? (
                  <span className="text-rose-400 flex items-center space-x-1 font-medium">
                    <AlertTriangle className="h-3 w-3 inline" />
                    <span>Over cap</span>
                  </span>
                ) : (
                  <span>${(b.monthlyBudget - b.spent).toLocaleString()} left</span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
