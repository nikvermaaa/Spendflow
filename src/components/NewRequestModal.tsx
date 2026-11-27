"use strict";
"use client";

import React, { useState } from "react";
import { SpendRequest, Department, BillingFrequency, SpendCategory } from "@/types";
import { X, Plus } from "lucide-react";

interface NewRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (request: any) => Promise<void>;
}

const DEPARTMENTS: Department[] = [
  "Engineering",
  "Marketing",
  "Sales",
  "Design",
  "Operations",
  "Finance",
];

const CATEGORIES: SpendCategory[] = [
  "Infrastructure",
  "Developer Tools",
  "Marketing & Growth",
  "Design & Creative",
  "Sales & CRM",
  "Security & Compliance",
  "Productivity & Collaboration",
];

const FREQUENCIES: BillingFrequency[] = [
  "monthly",
  "quarterly",
  "annual",
  "one-time",
];

export function NewRequestModal({
  isOpen,
  onClose,
  onCreate,
}: NewRequestModalProps) {
  if (!isOpen) return null;

  const [vendorName, setVendorName] = useState("");
  const [category, setCategory] = useState<SpendCategory>("Developer Tools");
  const [amount, setAmount] = useState("");
  const [spendLimit, setSpendLimit] = useState("");
  const [frequency, setFrequency] = useState<BillingFrequency>("monthly");
  const [department, setDepartment] = useState<Department>("Engineering");
  const [owner, setOwner] = useState("");
  const [renewalDate, setRenewalDate] = useState(
    new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split("T")[0]
  );
  const [description, setDescription] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!vendorName || !amount || !owner) return;

    setIsSubmitting(true);
    try {
      await onCreate({
        vendorName,
        category,
        amount: parseFloat(amount),
        spendLimit: parseFloat(spendLimit || amount),
        frequency,
        department,
        owner,
        renewalDate,
        description,
        source: "manual",
        status: "pending",
      });
      onClose();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-xl bg-[#0d0d0d] border border-white/10 rounded-[30px] shadow-2xl overflow-hidden my-8">
        <div className="p-6 border-b border-white/[0.08] flex items-center justify-between bg-black/50">
          <div>
            <h3 className="text-base font-bold text-white tracking-tight">
              Create New Spend Request
            </h3>
            <p className="text-xs text-[#757575] mt-0.5">
              Submit a software subscription or vendor contract for review
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-neutral-400 hover:text-white hover:bg-white/[0.08] transition"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
                Vendor Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Snowflake, Figma, Datadog"
                value={vendorName}
                onChange={(e) => setVendorName(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-black border border-white/10 text-white focus:outline-none focus:border-white/30"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as SpendCategory)}
                className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-black border border-white/10 text-white focus:outline-none focus:border-white/30"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
                Cost ($ USD) *
              </label>
              <input
                type="number"
                step="any"
                required
                placeholder="e.g. 1200"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-black border border-white/10 text-white focus:outline-none focus:border-white/30 font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
                Cadence
              </label>
              <select
                value={frequency}
                onChange={(e) => setFrequency(e.target.value as BillingFrequency)}
                className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-black border border-white/10 text-white focus:outline-none focus:border-white/30 capitalize"
              >
                {FREQUENCIES.map((f) => (
                  <option key={f} value={f}>
                    {f}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
                Spend Limit ($)
              </label>
              <input
                type="number"
                step="any"
                placeholder="Defaults to amount"
                value={spendLimit}
                onChange={(e) => setSpendLimit(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-black border border-white/10 text-white focus:outline-none focus:border-white/30 font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
                Department *
              </label>
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value as Department)}
                className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-black border border-white/10 text-white focus:outline-none focus:border-white/30"
              >
                {DEPARTMENTS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
                Owner *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Alex Chen"
                value={owner}
                onChange={(e) => setOwner(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-black border border-white/10 text-white focus:outline-none focus:border-white/30"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
                Renewal Date
              </label>
              <input
                type="date"
                value={renewalDate}
                onChange={(e) => setRenewalDate(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-black border border-white/10 text-white focus:outline-none focus:border-white/30"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
              Justification & Description
            </label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What this service does and why it is needed..."
              className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-black border border-white/10 text-white focus:outline-none focus:border-white/30"
            />
          </div>

          <div className="pt-4 border-t border-white/[0.08] flex items-center justify-end space-x-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-full text-xs font-medium text-neutral-400 hover:text-white bg-white/[0.06] hover:bg-white/[0.12] transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center space-x-1.5 px-5 py-2 rounded-full text-xs font-bold text-black bg-white hover:bg-neutral-200 shadow-md transition active:scale-95"
            >
              <Plus className="h-3.5 w-3.5 stroke-[2.5]" />
              <span>{isSubmitting ? "Creating..." : "Submit Request"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
