"use strict";
"use client";

import React, { useState } from "react";
import { SpendRequest, RequestStatus, Department, BillingFrequency, SpendCategory } from "@/types";
import { 
  X, 
  Save, 
  Trash2, 
  Sparkles, 
  Clock, 
  CheckCircle2, 
  ShieldAlert, 
  History,
  User,
  Building,
  DollarSign,
  Calendar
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-gray-900 border border-gray-800 rounded-2xl shadow-2xl overflow-hidden my-8">
        {/* Header */}
        <div className="p-5 border-b border-gray-800 flex items-center justify-between bg-gray-950/60">
          <div className="flex items-center space-x-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center font-bold text-white shadow">
              {vendorName.substring(0, 2).toUpperCase() || "??"}
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="text-base font-bold text-white">
                  Edit Spend Request
                </h3>
                <span className="text-xs text-gray-400 font-mono">
                  #{request.id}
                </span>
                {request.source === "claude_mcp" && (
                  <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-purple-950 text-purple-300 border border-purple-800">
                    <Sparkles className="h-2.5 w-2.5" />
                    <span>Created by Claude</span>
                  </span>
                )}
              </div>
              <p className="text-xs text-gray-400">
                Created on {new Date(request.createdAt).toLocaleDateString()} • Human Review & Modification
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800 transition"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          {/* Row 1: Vendor Name & Category */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">
                Vendor Name *
              </label>
              <input
                type="text"
                required
                value={vendorName}
                onChange={(e) => setVendorName(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl bg-gray-950 border border-gray-800 text-gray-100 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">
                Spend Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as SpendCategory)}
                className="w-full px-3 py-2 text-xs rounded-xl bg-gray-950 border border-gray-800 text-gray-100 focus:outline-none focus:border-indigo-500"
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
              <label className="block text-xs font-semibold text-gray-300 mb-1">
                Cost ($ USD) *
              </label>
              <input
                type="number"
                step="any"
                required
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl bg-gray-950 border border-gray-800 text-gray-100 focus:outline-none focus:border-indigo-500 font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">
                Billing Cadence
              </label>
              <select
                value={frequency}
                onChange={(e) => setFrequency(e.target.value as BillingFrequency)}
                className="w-full px-3 py-2 text-xs rounded-xl bg-gray-950 border border-gray-800 text-gray-100 focus:outline-none focus:border-indigo-500 capitalize"
              >
                {FREQUENCIES.map((f) => (
                  <option key={f} value={f}>
                    {f}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">
                Spend Limit Cap ($)
              </label>
              <input
                type="number"
                step="any"
                value={spendLimit}
                onChange={(e) => setSpendLimit(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl bg-gray-950 border border-gray-800 text-gray-100 focus:outline-none focus:border-indigo-500 font-mono"
              />
            </div>
          </div>

          {/* Row 3: Department, Owner, Renewal Date */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">
                Department *
              </label>
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value as Department)}
                className="w-full px-3 py-2 text-xs rounded-xl bg-gray-950 border border-gray-800 text-gray-100 focus:outline-none focus:border-indigo-500"
              >
                {DEPARTMENTS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">
                Responsible Owner *
              </label>
              <input
                type="text"
                required
                value={owner}
                onChange={(e) => setOwner(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl bg-gray-950 border border-gray-800 text-gray-100 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">
                Renewal Date
              </label>
              <input
                type="date"
                value={renewalDate}
                onChange={(e) => setRenewalDate(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl bg-gray-950 border border-gray-800 text-gray-100 focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          {/* Row 4: Status Selector */}
          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1">
              Governance & Approval Status *
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <button
                type="button"
                onClick={() => setStatus("pending")}
                className={`py-2 px-3 rounded-xl text-xs font-semibold border transition ${
                  status === "pending"
                    ? "bg-amber-950/80 text-amber-300 border-amber-500 ring-1 ring-amber-500/30"
                    : "bg-gray-950 text-gray-400 border-gray-800 hover:border-gray-700"
                }`}
              >
                ⏳ Pending
              </button>
              <button
                type="button"
                onClick={() => setStatus("approved")}
                className={`py-2 px-3 rounded-xl text-xs font-semibold border transition ${
                  status === "approved"
                    ? "bg-emerald-950/80 text-emerald-300 border-emerald-500 ring-1 ring-emerald-500/30"
                    : "bg-gray-950 text-gray-400 border-gray-800 hover:border-gray-700"
                }`}
              >
                ✅ Approved
              </button>
              <button
                type="button"
                onClick={() => setStatus("under_review")}
                className={`py-2 px-3 rounded-xl text-xs font-semibold border transition ${
                  status === "under_review"
                    ? "bg-blue-950/80 text-blue-300 border-blue-500 ring-1 ring-blue-500/30"
                    : "bg-gray-950 text-gray-400 border-gray-800 hover:border-gray-700"
                }`}
              >
                🔍 Under Review
              </button>
              <button
                type="button"
                onClick={() => setStatus("rejected")}
                className={`py-2 px-3 rounded-xl text-xs font-semibold border transition ${
                  status === "rejected"
                    ? "bg-rose-950/80 text-rose-300 border-rose-500 ring-1 ring-rose-500/30"
                    : "bg-gray-950 text-gray-400 border-gray-800 hover:border-gray-700"
                }`}
              >
                ❌ Rejected
              </button>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1">
              Business Justification / Description
            </label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Why this software or service is needed..."
              className="w-full px-3 py-2 text-xs rounded-xl bg-gray-950 border border-gray-800 text-gray-100 focus:outline-none focus:border-indigo-500"
            />
          </div>

          {/* Audit / Reason Note */}
          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1">
              Finance Admin Note (Optional)
            </label>
            <input
              type="text"
              value={editNotes}
              onChange={(e) => setEditNotes(e.target.value)}
              placeholder="e.g. Adjusted limit per negotiated Q4 enterprise discount"
              className="w-full px-3 py-2 text-xs rounded-xl bg-gray-950 border border-gray-800 text-gray-100 focus:outline-none focus:border-indigo-500 placeholder-gray-600"
            />
          </div>

          {/* Audit Log Trail */}
          <div className="pt-3 border-t border-gray-800">
            <div className="flex items-center space-x-1.5 text-xs font-semibold text-gray-300 mb-2">
              <History className="h-3.5 w-3.5 text-indigo-400" />
              <span>Audit Trail ({request.auditLog?.length || 0} events)</span>
            </div>
            <div className="space-y-2 max-h-36 overflow-y-auto pr-1">
              {request.auditLog?.map((entry) => (
                <div
                  key={entry.id}
                  className="p-2.5 rounded-lg bg-gray-950 border border-gray-800/80 text-[11px] space-y-1"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-gray-200">
                      {entry.action}
                    </span>
                    <span className="text-gray-500">
                      {new Date(entry.timestamp).toLocaleString()}
                    </span>
                  </div>
                  <div className="text-gray-400 flex items-center justify-between">
                    <span>By: <strong className="text-gray-300">{entry.actor}</strong></span>
                    {entry.notes && <span className="italic text-gray-400">"{entry.notes}"</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Modal Footer */}
          <div className="pt-4 border-t border-gray-800 flex items-center justify-between">
            <button
              type="button"
              onClick={handleDelete}
              disabled={isDeleting}
              className="inline-flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-medium text-rose-400 bg-rose-950/40 border border-rose-900/60 hover:bg-rose-900/40 transition"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>{isDeleting ? "Deleting..." : "Delete Request"}</span>
            </button>

            <div className="flex items-center space-x-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-xs font-medium text-gray-400 hover:text-white bg-gray-800/80 hover:bg-gray-800 transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSaving}
                className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 shadow-md shadow-indigo-600/30 transition"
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
