export type Department = 
  | "Engineering"
  | "Marketing"
  | "Sales"
  | "Operations"
  | "Design"
  | "Finance";

export type BillingFrequency = "monthly" | "quarterly" | "annual" | "one-time";

export type RequestStatus = "pending" | "approved" | "rejected" | "under_review";

export type SpendCategory = 
  | "Infrastructure"
  | "Developer Tools"
  | "Marketing & Growth"
  | "Design & Creative"
  | "Sales & CRM"
  | "Security & Compliance"
  | "Productivity & Collaboration";

export interface AuditLogEntry {
  id: string;
  action: string;
  timestamp: string;
  actor: string;
  notes?: string;
}

export interface SpendRequest {
  id: string;
  vendorName: string;
  category: SpendCategory;
  amount: number;
  currency: string;
  frequency: BillingFrequency;
  department: Department;
  owner: string;
  spendLimit: number;
  renewalDate: string; // YYYY-MM-DD
  description: string;
  status: RequestStatus;
  source: "claude_mcp" | "manual";
  createdAt: string;
  updatedAt: string;
  auditLog: AuditLogEntry[];
}

export interface DepartmentBudget {
  department: Department;
  monthlyBudget: number;
  spent: number;
  allocated: number;
  currency: string;
}

export interface DashboardStats {
  totalMonthlySpend: number;
  activeVendorsCount: number;
  pendingApprovalsCount: number;
  totalMonthlyBudget: number;
  budgetUtilizationPercentage: number;
  annualRunRate: number;
}
