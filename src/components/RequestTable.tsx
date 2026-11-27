"use strict";
"use client";

import React, { useState } from "react";
import { SpendRequest, RequestStatus, Department } from "@/types";
import { 
  Search, 
  Filter, 
  Bot, 
  User, 
  Calendar, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Eye, 
  Edit3, 
  Sparkles,
  ChevronRight,
  ShieldAlert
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
    // Tab filter
    if (activeTab !== "all" && r.status !== activeTab) {
      return false;
    }
    // Department filter
    if (selectedDepartment && r.department !== selectedDepartment) {
      return false;
    }
    // Search query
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
          <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-950/70 text-emerald-400 border border-emerald-800/60">
            <CheckCircle2 className="h-3 w-3" />
            <span>Approved</span>
          </span>
        );
      case "pending":
        return (
          <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-950/70 text-amber-400 border border-amber-800/60 animate-pulse">
            <Clock className="h-3 w-3" />
            <span>Pending</span>
          </span>
        );
      case "under_review":
        return (
          <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-950/70 text-blue-400 border border-blue-800/60">
            <Eye className="h-3 w-3" />
            <span>Under Review</span>
          </span>
        );
      case "rejected":
        return (
          <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-rose-950/70 text-rose-400 border border-rose-800/60">
            <XCircle className="h-3 w-3" />
            <span>Rejected</span>
          </span>
        );
    }
  };

  return (
    <div className="rounded-2xl bg-gray-900/60 border border-gray-800/80 overflow-hidden">
      {/* Header & Filter Controls */}
      <div className="p-4 sm:p-5 border-b border-gray-800/80 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          {/* Status Tabs */}
          <div className="flex items-center space-x-1 p-1 bg-gray-950/60 border border-gray-800/80 rounded-xl overflow-x-auto">
            <button
              onClick={() => setActiveTab("all")}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition whitespace-nowrap ${
                activeTab === "all"
                  ? "bg-gray-800 text-white shadow-sm"
                  : "text-gray-400 hover:text-gray-200"
              }`}
            >
              All Requests ({counts.all})
            </button>
            <button
              onClick={() => setActiveTab("pending")}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition whitespace-nowrap flex items-center space-x-1.5 ${
                activeTab === "pending"
                  ? "bg-amber-950/80 text-amber-300 border border-amber-800/60"
                  : "text-gray-400 hover:text-amber-400"
              }`}
            >
              <span>Pending</span>
              {counts.pending > 0 && (
                <span className="h-4 w-4 rounded-full bg-amber-500/20 text-amber-400 text-[10px] flex items-center justify-center font-bold">
                  {counts.pending}
                </span>
              )}
            </button>
            <button
              onClick={() => setActiveTab("approved")}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition whitespace-nowrap ${
                activeTab === "approved"
                  ? "bg-emerald-950/80 text-emerald-300 border border-emerald-800/60"
                  : "text-gray-400 hover:text-emerald-400"
              }`}
            >
              Approved ({counts.approved})
            </button>
            <button
              onClick={() => setActiveTab("under_review")}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition whitespace-nowrap ${
                activeTab === "under_review"
                  ? "bg-blue-950/80 text-blue-300 border border-blue-800/60"
                  : "text-gray-400 hover:text-blue-400"
              }`}
            >
              Under Review ({counts.under_review})
            </button>
            <button
              onClick={() => setActiveTab("rejected")}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition whitespace-nowrap ${
                activeTab === "rejected"
                  ? "bg-rose-950/80 text-rose-300 border border-rose-800/60"
                  : "text-gray-400 hover:text-rose-400"
              }`}
            >
              Rejected ({counts.rejected})
            </button>
          </div>

          {/* Department Filter & Search */}
          <div className="flex items-center space-x-2">
            {selectedDepartment && (
              <span className="inline-flex items-center space-x-1 text-xs bg-indigo-950 text-indigo-300 border border-indigo-800 px-2.5 py-1 rounded-lg">
                <span>Dept: {selectedDepartment}</span>
                <button
                  onClick={() => onSelectDepartment("")}
                  className="hover:text-white ml-1 font-bold"
                >
                  ×
                </button>
              </span>
            )}

            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-500" />
              <input
                type="text"
                placeholder="Search vendor, owner, tag..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl bg-gray-950/80 border border-gray-800 text-gray-200 placeholder-gray-500 focus:outline-none focus:border-indigo-500 transition"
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
              className="h-16 rounded-xl bg-gray-800/30 animate-pulse"
            />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="p-12 text-center">
          <div className="h-12 w-12 rounded-2xl bg-gray-800/60 text-gray-400 flex items-center justify-center mx-auto mb-3">
            <Filter className="h-6 w-6" />
          </div>
          <h3 className="text-sm font-semibold text-gray-200">No requests found</h3>
          <p className="text-xs text-gray-400 mt-1 max-w-sm mx-auto">
            Try adjusting your search terms, status tabs, or department filters.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-800/80 text-[11px] font-semibold text-gray-400 uppercase tracking-wider bg-gray-950/40">
                <th className="py-3 px-4 sm:px-6">Vendor & Service</th>
                <th className="py-3 px-4">Amount & Limit</th>
                <th className="py-3 px-4">Department & Owner</th>
                <th className="py-3 px-4">Source</th>
                <th className="py-3 px-4">Renewal</th>
                <th className="py-3 px-4">Approval Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800/60 text-xs">
              {filtered.map((req) => (
                <tr
                  key={req.id}
                  id={req.id}
                  className="hover:bg-gray-800/30 transition group"
                >
                  {/* Vendor Name & Category */}
                  <td className="py-3.5 px-4 sm:px-6">
                    <div className="flex items-center space-x-3">
                      <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-gray-800 to-gray-700 flex items-center justify-center font-bold text-xs text-gray-200 border border-gray-700 shadow-sm shrink-0">
                        {req.vendorName.substring(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="font-semibold text-gray-100 group-hover:text-indigo-300 transition">
                            {req.vendorName}
                          </span>
                          <span className="text-[10px] text-gray-500 font-mono">
                            #{req.id}
                          </span>
                        </div>
                        <div className="flex items-center space-x-1.5 mt-0.5">
                          <span className="text-[11px] text-gray-400">
                            {req.category}
                          </span>
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* Amount & Limit */}
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <div className="font-bold text-gray-100 text-sm">
                      ${req.amount.toLocaleString()}
                      <span className="text-xs font-normal text-gray-400">
                        {" "}
                        / {req.frequency}
                      </span>
                    </div>
                    <div className="text-[11px] text-gray-400 mt-0.5">
                      Cap: ${req.spendLimit.toLocaleString()}
                    </div>
                  </td>

                  {/* Department & Owner */}
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <div className="text-gray-200 font-medium">
                      {req.department}
                    </div>
                    <div className="text-[11px] text-gray-400 flex items-center space-x-1 mt-0.5">
                      <User className="h-3 w-3 text-gray-500" />
                      <span>{req.owner}</span>
                    </div>
                  </td>

                  {/* Source */}
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    {req.source === "claude_mcp" ? (
                      <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-purple-950/80 text-purple-300 border border-purple-800/60 shadow-sm">
                        <Sparkles className="h-3 w-3 text-purple-400" />
                        <span>Claude MCP</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-gray-800/80 text-gray-300 border border-gray-700/60">
                        <User className="h-3 w-3 text-gray-400" />
                        <span>Manual</span>
                      </span>
                    )}
                  </td>

                  {/* Renewal Date */}
                  <td className="py-3.5 px-4 whitespace-nowrap text-gray-300 text-[11px]">
                    <div className="flex items-center space-x-1.5">
                      <Calendar className="h-3.5 w-3.5 text-gray-500" />
                      <span>{req.renewalDate}</span>
                    </div>
                  </td>

                  {/* Status & Quick Action Dropdown */}
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <div className="flex items-center space-x-2">
                      {getStatusBadge(req.status)}

                      {/* Quick action buttons */}
                      {req.status === "pending" && (
                        <div className="flex items-center space-x-1">
                          <button
                            onClick={() => onQuickStatusChange(req.id, "approved")}
                            className="p-1 rounded text-gray-400 hover:text-emerald-400 hover:bg-emerald-950/40 transition"
                            title="Approve Request"
                          >
                            <CheckCircle2 className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => onQuickStatusChange(req.id, "rejected")}
                            className="p-1 rounded text-gray-400 hover:text-rose-400 hover:bg-rose-950/40 transition"
                            title="Reject Request"
                          >
                            <XCircle className="h-4 w-4" />
                          </button>
                        </div>
                      )}
                    </div>
                  </td>

                  {/* Edit / Inspect */}
                  <td className="py-3.5 px-4 text-right whitespace-nowrap">
                    <button
                      onClick={() => onEditRequest(req)}
                      className="inline-flex items-center space-x-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-gray-800/80 text-gray-200 hover:bg-gray-700 transition border border-gray-700/80"
                    >
                      <Edit3 className="h-3.5 w-3.5 text-gray-400" />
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
