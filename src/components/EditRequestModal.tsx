"use strict";
"use client";

import React, { useState } from "react";
import { SpendRequest, RequestStatus, Department, BillingFrequency, SpendCategory } from "@/types";
import { 
  X, 
  Save, 
  Trash2, 
  Sparkles, 
  History,
  Check
} from "lucide-react";

interface EditRequestModalProps {
  request: SpendRequest | null;
  onClose: () => void;
  onSave: (id: string, updates: Partial<SpendRequest>, notes?: string) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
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

export function EditRequestModal({
  request,
  onClose,
  onSave,
  onDelete,
}: EditRequestModalProps) {
  if (!request) return null;

  const [vendorName, setVendorName] = useState(request.vendorName);
  const [category, setCategory] = useState<SpendCategory>(request.category);
  const [amount, setAmount] = useState(request.amount.toString());
  const [spendLimit, setSpendLimit] = useState(request.spendLimit.toString());
  const [frequency, setFrequency] = useState<BillingFrequency>(request.frequency);
  const [department, setDepartment] = useState<Department>(request.department);
  const [owner, setOwner] = useState(request.owner);
  const [renewalDate, setRenewalDate] = useState(request.renewalDate);
  const [description, setDescription] = useState(request.description);
  const [status, setStatus] = useState<RequestStatus>(request.status);
  const [editNotes, setEditNotes] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await onSave(
        request.id,
        {
          vendorName,
          category,
          amount: parseFloat(amount) || 0,
          spendLimit: parseFloat(spendLimit) || 0,
          frequency,
          department,
          owner,
          renewalDate,
          description,
          status,
        },
        editNotes.trim() ? editNotes : undefined
      );
      onClose();
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm(`Are you sure you want to delete the spend request for ${request.vendorName}?`)) {
      return;
    }
    setIsDeleting(true);
    try {
      await onDelete(request.id);
      onClose();
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-[#0d0d0d] border border-white/10 rounded-[30px] shadow-2xl overflow-hidden my-8">
        {/* Header */}
        <div className="p-6 border-b border-white/[0.08] flex items-center justify-between bg-black/50">
          <div className="flex items-center space-x-3.5">
            <div className="h-10 w-10 rounded-[12px] bg-gradient-to-b from-neutral-800 to-neutral-950 flex items-center justify-center font-bold text-sm text-white border border-white/20 shadow">
              {vendorName.substring(0, 2).toUpperCase() || "??"}
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="text-base font-bold text-white tracking-tight">
                  Edit Spend Request
                </h3>
                <span className="text-xs text-[#757575] font-mono">
                  #{request.id}
                </span>
                {request.source === "claude_mcp" && (
                  <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[10px] font-medium bg-white/[0.08] text-white border border-white/15">
                    <Sparkles className="h-2.5 w-2.5" />
                    <span>Created by Claude</span>
                  </span>
                )}
              </div>
              <p className="text-xs text-[#757575] mt-0.5">
                Created on {new Date(request.createdAt).toLocaleDateString()} • Human Review & Modification Gate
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

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto text-xs">
          {/* Row 1: Vendor Name & Category */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
                Vendor Name *
              </label>
              <input
                type="text"
                required
                value={vendorName}
                onChange={(e) => setVendorName(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-black border border-white/10 text-white focus:outline-none focus:border-white/30"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
                Spend Category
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

          {/* Row 2: Amount, Frequency, Spend Limit */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
                Cost ($ USD) *
              </label>
              <input
                type="number"
                step="any"
                required
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-black border border-white/10 text-white focus:outline-none focus:border-white/30 font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
                Billing Cadence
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
                Spend Limit Cap ($)
              </label>
              <input
                type="number"
                step="any"
                value={spendLimit}
                onChange={(e) => setSpendLimit(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-black border border-white/10 text-white focus:outline-none focus:border-white/30 font-mono"
              />
            </div>
          </div>

          {/* Row 3: Department, Owner, Renewal Date */}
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
                Responsible Owner *
              </label>
              <input
                type="text"
                required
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

          {/* Row 4: Status Selector (Woday Pill Toggles) */}
          <div>
            <label className="block text-xs font-semibold text-neutral-300 mb-2">
              Approval Status & Gate
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <button
                type="button"
                onClick={() => setStatus("pending")}
                className={`py-2 px-3 rounded-full text-xs font-semibold transition border ${
                  status === "pending"
                    ? "bg-amber-400 text-black border-amber-400 font-bold"
                    : "bg-black text-[#757575] border-white/10 hover:border-white/20"
                }`}
              >
                Pending
              </button>
              <button
                type="button"
                onClick={() => setStatus("approved")}
                className={`py-2 px-3 rounded-full text-xs font-semibold transition border ${
                  status === "approved"
                    ? "bg-white text-black border-white font-bold"
                    : "bg-black text-[#757575] border-white/10 hover:border-white/20"
                }`}
              >
                Approved
              </button>
              <button
                type="button"
                onClick={() => setStatus("under_review")}
                className={`py-2 px-3 rounded-full text-xs font-semibold transition border ${
                  status === "under_review"
                    ? "bg-neutral-200 text-black border-neutral-200 font-bold"
                    : "bg-black text-[#757575] border-white/10 hover:border-white/20"
                }`}
              >
                Under Review
              </button>
              <button
                type="button"
                onClick={() => setStatus("rejected")}
                className={`py-2 px-3 rounded-full text-xs font-semibold transition border ${
                  status === "rejected"
                    ? "bg-rose-500 text-white border-rose-500 font-bold"
                    : "bg-black text-[#757575] border-white/10 hover:border-white/20"
                }`}
              >
                Rejected
              </button>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
              Description & Business Justification
            </label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Why this vendor is needed..."
              className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-black border border-white/10 text-white focus:outline-none focus:border-white/30"
            />
          </div>

          {/* Audit / Reason Note */}
          <div>
            <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
              Finance Admin Note (Optional)
            </label>
            <input
              type="text"
              value={editNotes}
              onChange={(e) => setEditNotes(e.target.value)}
              placeholder="e.g. Adjusted spend limit per negotiated annual discount"
              className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-black border border-white/10 text-white focus:outline-none focus:border-white/30 placeholder-neutral-600"
            />
          </div>

          {/* Audit Log Trail */}
          <div className="pt-3 border-t border-white/[0.08]">
            <div className="flex items-center space-x-1.5 text-xs font-semibold text-white mb-2.5">
              <History className="h-3.5 w-3.5 text-neutral-400" />
              <span>Audit Trail ({request.auditLog?.length || 0} events)</span>
            </div>
            <div className="space-y-2 max-h-36 overflow-y-auto pr-1">
              {request.auditLog?.map((entry) => (
                <div
                  key={entry.id}
                  className="p-3 rounded-[14px] bg-black border border-white/[0.08] text-[11px] space-y-1"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-white">
                      {entry.action}
                    </span>
                    <span className="text-[#757575]">
                      {new Date(entry.timestamp).toLocaleString()}
                    </span>
                  </div>
                  <div className="text-[#757575] flex items-center justify-between">
                    <span>Actor: <strong className="text-neutral-300">{entry.actor}</strong></span>
                    {entry.notes && <span className="italic text-neutral-400">"{entry.notes}"</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Modal Footer */}
          <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between">
            <button
              type="button"
              onClick={handleDelete}
              disabled={isDeleting}
              className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-full text-xs font-medium text-rose-400 hover:text-rose-300 bg-rose-500/10 border border-rose-500/20 hover:bg-rose-500/20 transition"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>{isDeleting ? "Deleting..." : "Delete"}</span>
            </button>

            <div className="flex items-center space-x-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-full text-xs font-medium text-neutral-400 hover:text-white bg-white/[0.06] hover:bg-white/[0.12] transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSaving}
                className="inline-flex items-center space-x-1.5 px-5 py-2 rounded-full text-xs font-bold text-black bg-white hover:bg-neutral-200 shadow-md transition active:scale-95"
              >
                <Save className="h-3.5 w-3.5" />
                <span>{isSaving ? "Saving..." : "Save Changes"}</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
