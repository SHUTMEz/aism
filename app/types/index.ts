export type AccountStatus = "alive" | "die";

export interface Account {
  id: number;
  data: string;
  status: AccountStatus;
  used: number;
}

export interface Income {
  id: number;
  amount: number;
  note: string;
  timestamp: number;
}

export interface DashboardStats {
  today: number;
  month: number;
  year: number;
}

export interface ApiResponse {
  success: boolean;
  error?: string;
}
