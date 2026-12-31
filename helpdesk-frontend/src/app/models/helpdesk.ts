export type Role = 'USER' | 'TECHNICIAN' | 'ADMIN';
export type Priority = 'LOW' | 'MEDIUM' | 'HIGH';
export type Status = 'OPEN' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED';

export interface Category {
  _id: string;
  name: string;
  description?: string;
}

export interface Person {
  _id: string;
  name: string;
  email?: string;
  role?: Role;
}

export interface User {
  _id: string;
  name: string;
  email: string;
  role: Role;
}

export interface Ticket {
  _id: string;
  title: string;
  description: string;
  status: Status;
  priority: Priority;
  createdBy: Person | null;
  assignedTo: Person | null;
  category: Category | null;
}

export interface TicketInput {
  title: string;
  description: string;
  priority: Priority;
  category: string;
}