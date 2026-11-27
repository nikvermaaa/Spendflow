"use strict";
"use client";

import React, { useState } from "react";
import { SpendRequest, RequestStatus, Department } from "@/types";
import { 
  Search, 
  Filter, 
  Sparkles, 
  User, 
  Calendar, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Eye, 
  Edit3,
  SlidersHorizontal
} from "lucide-react";

interface RequestTableProps {
  requests: SpendRequest[];
  loading: boolean;
  selectedDepartment: string;
  onSelectDepartment: (dept: string) => void;
  onEditRequest: (request: SpendRequest) => void;
  onQuickStatusChange: (id: string, newStatus: RequestStatus) => void;
}

export function RequestTable({
  requests,
  loading,
  selectedDepartment,
  onSelectDepartment,
  onEditRequest,
  onQuickStatusChange,
}: RequestTableProps) {
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState<string>("all");

  // Filter requests
  const filtered = requests.filter((r) => {
    if (activeTab !== "all" && r.status !== activeTab) return false;
    if (selectedDepartment && r.department !== selectedDepartment) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      const match =
        r.vendorName.toLowerCase().includes(q) ||
        r.owner.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q) ||
        r.id.toLowerCase().includes(q);
      if (!match) return false;
    }
    return true;
  });

  const counts = {
    all: requests.length,
    pending: requests.filter((r) => r.status === "pending").length,
    approved: requests.filter((r) => r.status === "approved").length,
    under_review: requests.filter((r) => r.status === "under_review").length,
    rejected: requests.filter((r) => r.status === "rejected").length,
  };

  const getStatusBadge = (status: RequestStatus) => {
    switch (status) {
      case "approved":
        return (
          <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400"></span>
            <span>Approved</span>
          </span>
        );
      case "pending":
        return (
          <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-300 border border-amber-500/25">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse"></span>
            <span>Pending Review</span>
          </span>
        );
      case "under_review":
        return (
          <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-300 border border-blue-500/20">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-400"></span>
            <span>Under Review</span>
          </span>
        );
      case "rejected":
        return (
          <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-rose-500/10 text-rose-400 border border-rose-500/20">
            <span className="h-1.5 w-1.5 rounded-full bg-rose-400"></span>
            <span>Rejected</span>
          </span>
        );
    }
  };

  return (
    <div className="rounded-[28px] bg-[#0c0c0c] border border-white/[0.08] overflow-hidden scroll-mt-24" id="ledger">
      {/* Header & Filter Controls (Woday Pill Tabs) */}
      <div className="p-5 sm:p-6 border-b border-white/[0.06] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          {/* Pill Tabs */}
          <div className="flex items-center space-x-1.5 p-1 bg-black/60 border border-white/[0.08] rounded-full overflow-x-auto">
            <button
              onClick={() => setActiveTab("all")}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition whitespace-nowrap ${
                activeTab === "all"
                  ? "bg-white text-black font-semibold shadow-sm"
                  : "text-[#757575] hover:text-white"
              }`}
            >
              All ({counts.all})
            </button>
            <button
              onClick={() => setActiveTab("pending")}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition whitespace-nowrap flex items-center space-x-1.5 ${
                activeTab === "pending"
                  ? "bg-amber-400 text-black font-semibold"
                  : "text-[#757575] hover:text-amber-300"
              }`}
            >
              <span>Pending</span>
              {counts.pending > 0 && (
                <span className={`h-4 w-4 rounded-full text-[10px] flex items-center justify-center font-bold ${
                  activeTab === "pending" ? "bg-black/20 text-black" : "bg-amber-500/20 text-amber-300"
                }`}>
                  {counts.pending}
                </span>
              )}
            </button>
            <button
              onClick={() => setActiveTab("approved")}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition whitespace-nowrap ${
                activeTab === "approved"
                  ? "bg-white text-black font-semibold"
                  : "text-[#757575] hover:text-white"
              }`}
            >
              Approved ({counts.approved})
            </button>
            <button
              onClick={() => setActiveTab("under_review")}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition whitespace-nowrap ${
                activeTab === "under_review"
                  ? "bg-white text-black font-semibold"
                  : "text-[#757575] hover:text-white"
              }`}
            >
              Under Review ({counts.under_review})
            </button>
            <button
              onClick={() => setActiveTab("rejected")}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition whitespace-nowrap ${
                activeTab === "rejected"
                  ? "bg-white text-black font-semibold"
                  : "text-[#757575] hover:text-white"
              }`}
            >
              Rejected ({counts.rejected})
            </button>
          </div>

          {/* Department Filter & Search Pill */}
          <div className="flex items-center space-x-2">
            {selectedDepartment && (
              <span className="inline-flex items-center space-x-1.5 text-xs bg-white/[0.08] text-white border border-white/15 px-3 py-1.5 rounded-full">
                <span>Dept: {selectedDepartment}</span>
                <button
                  onClick={() => onSelectDepartment("")}
                  className="hover:text-rose-400 ml-1 font-bold text-sm"
                >
                  ×
                </button>
              </span>
            )}

            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3.5 top-2.5 h-3.5 w-3.5 text-neutral-500" />
              <input
                type="text"
                placeholder="Search vendor, owner, tag..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-1.5 text-xs rounded-full bg-black/60 border border-white/[0.1] text-white placeholder-neutral-500 focus:outline-none focus:border-white/30 transition"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Table view */}
      {loading ? (
        <div className="p-8 space-y-3">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="h-16 rounded-[18px] bg-neutral-900/40 animate-pulse"
            />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="p-16 text-center">
          <div className="h-12 w-12 rounded-[16px] bg-white/[0.05] border border-white/[0.08] text-neutral-400 flex items-center justify-center mx-auto mb-3">
            <Filter className="h-5 w-5" />
          </div>
          <h3 className="text-sm font-bold text-white">No requests match criteria</h3>
          <p className="text-xs text-[#757575] mt-1 max-w-sm mx-auto">
            Try adjusting your search terms, status tabs, or department filters.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/[0.06] text-[11px] font-semibold text-[#757575] uppercase tracking-wider bg-black/20">
                <th className="py-3.5 px-4 sm:px-6">Vendor & Service</th>
                <th className="py-3.5 px-4">Cost & Limit</th>
                <th className="py-3.5 px-4">Department & Owner</th>
                <th className="py-3.5 px-4">Source</th>
                <th className="py-3.5 px-4">Renewal</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.04] text-xs">
              {filtered.map((req) => (
                <tr
                  key={req.id}
                  id={req.id}
                  className="hover:bg-white/[0.02] transition-colors group"
                >
                  {/* Vendor Name & Squircle Logo */}
                  <td className="py-4 px-4 sm:px-6">
                    <div className="flex items-center space-x-3.5">
                      <div className="h-9 w-9 rounded-[10px] bg-gradient-to-b from-neutral-800 to-neutral-950 flex items-center justify-center font-bold text-xs text-white border border-white/15 shadow-sm shrink-0">
                        {req.vendorName.substring(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="font-bold text-white group-hover:text-neutral-200 transition">
                            {req.vendorName}
                          </span>
                          <span className="text-[10px] text-[#757575] font-mono">
                            #{req.id}
                          </span>
                        </div>
                        <div className="flex items-center space-x-1.5 mt-0.5">
                          <span className="text-[11px] text-[#757575]">
                            {req.category}
                          </span>
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* Cost & Limit */}
                  <td className="py-4 px-4 whitespace-nowrap">
                    <div className="font-bold text-white text-sm tracking-tight">
                      ${req.amount.toLocaleString()}
                      <span className="text-xs font-normal text-[#757575]">
                        {" "}
                        / {req.frequency}
                      </span>
                    </div>
                    <div className="text-[11px] text-[#757575] mt-0.5">
                      Cap: ${req.spendLimit.toLocaleString()}
                    </div>
                  </td>

                  {/* Department & Owner */}
                  <td className="py-4 px-4 whitespace-nowrap">
                    <div className="text-neutral-200 font-medium">
                      {req.department}
                    </div>
                    <div className="text-[11px] text-[#757575] flex items-center space-x-1 mt-0.5">
                      <User className="h-3 w-3 text-neutral-500" />
                      <span>{req.owner}</span>
                    </div>
                  </td>

                  {/* Source Pill */}
                  <td className="py-4 px-4 whitespace-nowrap">
                    {req.source === "claude_mcp" ? (
                      <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-[11px] font-medium bg-white/[0.08] text-white border border-white/15 shadow-sm">
                        <Sparkles className="h-3 w-3 text-white" />
                        <span>Claude MCP</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-[11px] font-medium bg-white/[0.04] text-[#757575] border border-white/[0.08]">
                        <User className="h-3 w-3 text-neutral-500" />
                        <span>Manual</span>
                      </span>
                    )}
                  </td>

                  {/* Renewal Date */}
                  <td className="py-4 px-4 whitespace-nowrap text-neutral-300 text-[11px]">
                    <div className="flex items-center space-x-1.5">
                      <Calendar className="h-3.5 w-3.5 text-neutral-500" />
                      <span>{req.renewalDate}</span>
                    </div>
                  </td>

                  {/* Status & Quick Action */}
                  <td className="py-4 px-4 whitespace-nowrap">
                    <div className="flex items-center space-x-2">
                      {getStatusBadge(req.status)}

                      {/* Quick action icons */}
                      {req.status === "pending" && (
                        <div className="flex items-center space-x-1">
                          <button
                            onClick={() => onQuickStatusChange(req.id, "approved")}
                            className="p-1 rounded-full text-neutral-400 hover:text-emerald-400 hover:bg-emerald-500/10 transition"
                            title="Quick Approve"
                          >
                            <CheckCircle2 className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => onQuickStatusChange(req.id, "rejected")}
                            className="p-1 rounded-full text-neutral-400 hover:text-rose-400 hover:bg-rose-500/10 transition"
                            title="Quick Reject"
                          >
                            <XCircle className="h-4 w-4" />
                          </button>
                        </div>
                      )}
                    </div>
                  </td>

                  {/* Edit Action (Woday Pill Button) */}
                  <td className="py-4 px-4 text-right whitespace-nowrap">
                    <button
                      onClick={() => onEditRequest(req)}
                      className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white/[0.08] hover:bg-white text-white hover:text-black transition-all duration-200 border border-white/15"
                    >
                      <Edit3 className="h-3 w-3" />
                      <span>Edit & Audit</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
