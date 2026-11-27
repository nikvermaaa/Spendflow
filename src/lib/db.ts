import fs from "fs";
import path from "path";
import { SpendRequest, DepartmentBudget, DashboardStats, Department, AuditLogEntry } from "@/types";

const DATA_DIR = process.env.VERCEL 
  ? path.join("/tmp", "spendflow-data") 
  : path.join(process.cwd(), "data");

const DATA_FILE = path.join(DATA_DIR, "spendflow.json");

interface DatabaseSchema {
  requests: SpendRequest[];
  budgets: Record<Department, number>;
}

const DEFAULT_BUDGETS: Record<Department, number> = {
  Engineering: 35000,
  Marketing: 18000,
  Sales: 15000,
  Design: 8000,
  Operations: 10000,
  Finance: 6000,
};

const SEED_REQUESTS: SpendRequest[] = [
  {
    id: "req-101",
    vendorName: "Amazon Web Services (AWS)",
    category: "Infrastructure",
    amount: 6850,
    currency: "USD",
    frequency: "monthly",
    department: "Engineering",
    owner: "Alex Chen",
    spendLimit: 7500,
    renewalDate: "2026-12-01",
    description: "Production Kubernetes cluster, RDS Postgres instances, and S3 data pipelines.",
    status: "approved",
    source: "manual",
    createdAt: "2026-11-01T09:30:00.000Z",
    updatedAt: "2026-11-01T10:15:00.000Z",
    auditLog: [
      {
        id: "aud-1",
        action: "Created request",
        timestamp: "2026-11-01T09:30:00.000Z",
        actor: "Alex Chen (Engineering Lead)",
        notes: "Initial annual renewal submission",
      },
      {
        id: "aud-2",
        action: "Approved by Finance",
        timestamp: "2026-11-01T10:15:00.000Z",
        actor: "VP of Finance",
        notes: "Budget verified against Q4 infrastructure cap",
      },
    ],
  },
  {
    id: "req-102",
    vendorName: "Datadog",
    category: "Developer Tools",
    amount: 2400,
    currency: "USD",
    frequency: "monthly",
    department: "Engineering",
    owner: "Alex Chen",
    spendLimit: 3000,
    renewalDate: "2026-12-15",
    description: "Application performance monitoring, APM traces, and security logging.",
    status: "pending",
    source: "claude_mcp",
    createdAt: "2026-11-26T14:20:00.000Z",
    updatedAt: "2026-11-26T14:20:00.000Z",
    auditLog: [
      {
        id: "aud-3",
        action: "Created via Claude MCP",
        timestamp: "2026-11-26T14:20:00.000Z",
        actor: "Claude Assistant (via User Prompt)",
        notes: "Parsed from vendor contract PDF submitted via Claude Desktop",
      },
    ],
  },
  {
    id: "req-103",
    vendorName: "Figma Enterprise",
    category: "Design & Creative",
    amount: 1500,
    currency: "USD",
    frequency: "monthly",
    department: "Design",
    owner: "Maya Patel",
    spendLimit: 1800,
    renewalDate: "2026-12-10",
    description: "Design system management, 25 editor seats for product & marketing design.",
    status: "approved",
    source: "manual",
    createdAt: "2026-11-10T11:00:00.000Z",
    updatedAt: "2026-11-10T12:00:00.000Z",
    auditLog: [
      {
        id: "aud-4",
        action: "Created request",
        timestamp: "2026-11-10T11:00:00.000Z",
        actor: "Maya Patel",
      },
      {
        id: "aud-5",
        action: "Approved",
        timestamp: "2026-11-10T12:00:00.000Z",
        actor: "Design Director",
      },
    ],
  },
  {
    id: "req-104",
    vendorName: "HubSpot Marketing Hub",
    category: "Marketing & Growth",
    amount: 3200,
    currency: "USD",
    frequency: "monthly",
    department: "Marketing",
    owner: "Liam Davies",
    spendLimit: 3500,
    renewalDate: "2026-12-20",
    description: "Email automation, customer lead tracking, and campaign landing pages.",
    status: "under_review",
    source: "claude_mcp",
    createdAt: "2026-11-25T16:45:00.000Z",
    updatedAt: "2026-11-27T08:10:00.000Z",
    auditLog: [
      {
        id: "aud-6",
        action: "Created via Claude MCP",
        timestamp: "2026-11-25T16:45:00.000Z",
        actor: "Claude Assistant",
        notes: "Created from email quote thread",
      },
      {
        id: "aud-7",
        action: "Status changed to Under Review",
        timestamp: "2026-11-27T08:10:00.000Z",
        actor: "Finance Team",
        notes: "Reviewing seat count utilization before renewal",
      },
    ],
  },
  {
    id: "req-105",
    vendorName: "Salesforce Cloud",
    category: "Sales & CRM",
    amount: 4500,
    currency: "USD",
    frequency: "monthly",
    department: "Sales",
    owner: "Rachel Green",
    spendLimit: 5000,
    renewalDate: "2027-01-15",
    description: "Enterprise CRM licenses for 30 SDRs and Account Executives.",
    status: "approved",
    source: "manual",
    createdAt: "2026-10-15T10:00:00.000Z",
    updatedAt: "2026-10-15T14:30:00.000Z",
    auditLog: [
      {
        id: "aud-8",
        action: "Approved",
        timestamp: "2026-10-15T14:30:00.000Z",
        actor: "Sales VP",
      },
    ],
  },
  {
    id: "req-106",
    vendorName: "GitHub Enterprise",
    category: "Developer Tools",
    amount: 1050,
    currency: "USD",
    frequency: "monthly",
    department: "Engineering",
    owner: "Alex Chen",
    spendLimit: 1200,
    renewalDate: "2026-12-28",
    description: "GitHub Enterprise Cloud organization seats and Actions runner minutes.",
    status: "pending",
    source: "claude_mcp",
    createdAt: "2026-11-27T11:15:00.000Z",
    updatedAt: "2026-11-27T11:15:00.000Z",
    auditLog: [
      {
        id: "aud-9",
        action: "Created via Claude MCP",
        timestamp: "2026-11-27T11:15:00.000Z",
        actor: "Claude Assistant",
        notes: "Parsed from procurement conversation",
      },
    ],
  },
];

// Helper to ensure data directory and file exist
function getDB(): DatabaseSchema {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(DATA_FILE)) {
      const initialData: DatabaseSchema = {
        requests: SEED_REQUESTS,
        budgets: DEFAULT_BUDGETS,
      };
      fs.writeFileSync(DATA_FILE, JSON.stringify(initialData, null, 2), "utf-8");
      return initialData;
    }
    const raw = fs.readFileSync(DATA_FILE, "utf-8");
    return JSON.parse(raw);
  } catch (error) {
    console.error("Error reading database:", error);
    return {
      requests: SEED_REQUESTS,
      budgets: DEFAULT_BUDGETS,
    };
  }
}

function saveDB(db: DatabaseSchema): void {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify(db, null, 2), "utf-8");
  } catch (error) {
    console.error("Error writing database:", error);
  }
}

export function getAllRequests(filters?: {
  department?: Department;
  status?: string;
  search?: string;
}): SpendRequest[] {
  const db = getDB();
  let list = db.requests;

  if (filters?.department) {
    list = list.filter((r) => r.department === filters.department);
  }
  if (filters?.status && filters.status !== "all") {
    list = list.filter((r) => r.status === filters.status);
  }
  if (filters?.search) {
    const q = filters.search.toLowerCase();
    list = list.filter(
      (r) =>
        r.vendorName.toLowerCase().includes(q) ||
        r.owner.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q)
    );
  }

  // Sort: newest first
  return list.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export function getRequestById(id: string): SpendRequest | null {
  const db = getDB();
  return db.requests.find((r) => r.id === id) || null;
}

export function createRequest(data: Omit<SpendRequest, "id" | "createdAt" | "updatedAt" | "auditLog"> & {
  actor?: string;
  notes?: string;
}): SpendRequest {
  const db = getDB();
  const id = `req-${Date.now().toString().slice(-6)}`;
  const now = new Date().toISOString();

  const auditEntry: AuditLogEntry = {
    id: `aud-${Date.now().toString().slice(-6)}`,
    action: data.source === "claude_mcp" ? "Created via Claude MCP" : "Created manually",
    timestamp: now,
    actor: data.actor || (data.source === "claude_mcp" ? "Claude Assistant" : data.owner),
    notes: data.notes || (data.source === "claude_mcp" ? "Automatically structured and submitted by Claude" : "Manual submission"),
  };

  const newRequest: SpendRequest = {
    id,
    vendorName: data.vendorName,
    category: data.category,
    amount: Number(data.amount),
    currency: data.currency || "USD",
    frequency: data.frequency || "monthly",
    department: data.department,
    owner: data.owner,
    spendLimit: Number(data.spendLimit) || Number(data.amount),
    renewalDate: data.renewalDate,
    description: data.description,
    status: data.status || "pending",
    source: data.source || "manual",
    createdAt: now,
    updatedAt: now,
    auditLog: [auditEntry],
  };

  db.requests.unshift(newRequest);
  saveDB(db);
  return newRequest;
}

export function updateRequest(
  id: string,
  updates: Partial<SpendRequest>,
  actor: string = "Finance Admin",
  notes?: string
): SpendRequest | null {
  const db = getDB();
  const index = db.requests.findIndex((r) => r.id === id);
  if (index === -1) return null;

  const current = db.requests[index];
  const now = new Date().toISOString();

  // Determine what changed for the audit log
  const changes: string[] = [];
  if (updates.status && updates.status !== current.status) {
    changes.push(`status changed from ${current.status} to ${updates.status}`);
  }
  if (updates.amount !== undefined && Number(updates.amount) !== current.amount) {
    changes.push(`amount changed from $${current.amount} to $${updates.amount}`);
  }
  if (updates.spendLimit !== undefined && Number(updates.spendLimit) !== current.spendLimit) {
    changes.push(`spend limit changed from $${current.spendLimit} to $${updates.spendLimit}`);
  }
  if (updates.department && updates.department !== current.department) {
    changes.push(`department changed to ${updates.department}`);
  }
  if (updates.renewalDate && updates.renewalDate !== current.renewalDate) {
    changes.push(`renewal date updated to ${updates.renewalDate}`);
  }

  const changeDescription = changes.length > 0 ? changes.join(", ") : "Updated details";

  const auditEntry: AuditLogEntry = {
    id: `aud-${Date.now().toString().slice(-6)}`,
    action: `Edited by ${actor}: ${changeDescription}`,
    timestamp: now,
    actor,
    notes: notes || undefined,
  };

  const updated: SpendRequest = {
    ...current,
    ...updates,
    amount: updates.amount !== undefined ? Number(updates.amount) : current.amount,
    spendLimit: updates.spendLimit !== undefined ? Number(updates.spendLimit) : current.spendLimit,
    updatedAt: now,
    auditLog: [auditEntry, ...current.auditLog],
  };

  db.requests[index] = updated;
  saveDB(db);
  return updated;
}

export function deleteRequest(id: string): boolean {
  const db = getDB();
  const initialLength = db.requests.length;
  db.requests = db.requests.filter((r) => r.id !== id);
  if (db.requests.length !== initialLength) {
    saveDB(db);
    return true;
  }
  return false;
}

export function getDepartmentBudgets(): DepartmentBudget[] {
  const db = getDB();
  const departments: Department[] = [
    "Engineering",
    "Marketing",
    "Sales",
    "Design",
    "Operations",
    "Finance",
  ];

  return departments.map((dept) => {
    const monthlyBudget = db.budgets[dept] || 10000;
    
    // Calculate monthly spent (only approved requests)
    const deptRequests = db.requests.filter((r) => r.department === dept);
    
    let spent = 0;
    let allocated = 0;

    deptRequests.forEach((req) => {
      let monthlyCost = req.amount;
      if (req.frequency === "annual") monthlyCost = req.amount / 12;
      if (req.frequency === "quarterly") monthlyCost = req.amount / 3;

      if (req.status === "approved") {
        spent += monthlyCost;
      }
      if (req.status === "approved" || req.status === "pending" || req.status === "under_review") {
        allocated += monthlyCost;
      }
    });

    return {
      department: dept,
      monthlyBudget,
      spent: Math.round(spent),
      allocated: Math.round(allocated),
      currency: "USD",
    };
  });
}

export function getDashboardStats(): DashboardStats {
  const db = getDB();
  const budgets = getDepartmentBudgets();

  let totalMonthlySpend = 0;
  let totalMonthlyBudget = 0;
  let pendingCount = 0;
  const uniqueVendors = new Set<string>();

  budgets.forEach((b) => {
    totalMonthlySpend += b.spent;
    totalMonthlyBudget += b.monthlyBudget;
  });

  db.requests.forEach((r) => {
    if (r.status === "approved") {
      uniqueVendors.add(r.vendorName.toLowerCase().trim());
    }
    if (r.status === "pending" || r.status === "under_review") {
      pendingCount++;
    }
  });

  const budgetUtilizationPercentage = totalMonthlyBudget > 0 
    ? Math.round((totalMonthlySpend / totalMonthlyBudget) * 100) 
    : 0;

  return {
    totalMonthlySpend: Math.round(totalMonthlySpend),
    activeVendorsCount: uniqueVendors.size,
    pendingApprovalsCount: pendingCount,
    totalMonthlyBudget,
    budgetUtilizationPercentage,
    annualRunRate: Math.round(totalMonthlySpend * 12),
  };
}

export function resetToSeed(): DatabaseSchema {
  const initialData: DatabaseSchema = {
    requests: SEED_REQUESTS,
    budgets: DEFAULT_BUDGETS,
  };
  saveDB(initialData);
  return initialData;
}
