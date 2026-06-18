export type Role = "ADMIN_PENERIMAAN" | "KASIR";

export type User = {
  id: string;
  name: string;
  role: Role;
  avatar?: string;
};

export type TaskStatus = "ANTREAN" | "DIPROSES" | "SELESAI";

export type TaskPriority = "HIGH" | "ROUTINE" | "INSPECTION";

export type Task = {
  id: string;
  title: string;
  description?: string;
  priority: TaskPriority;
  vehicleDetails: string;
  status: TaskStatus;
  dueDate?: string;
  progress?: number;
  completedDate?: string;
};

export interface HistoryRecord {
  id: string;
  date: string;
  plateNo: string;
  customerName: string;
  totalCost: number;
  status: "SELESAI" | "TERTUNDA";
}

export {};
