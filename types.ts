// Base Cosmic object interface
export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

// Package type
export interface Package extends CosmicObject {
  type: 'packages';
  metadata: {
    package_name?: string;
    speed_mbps?: number;
    monthly_price?: number;
    description?: string;
    active?: boolean;
  };
}

// Customer type
export interface Customer extends CosmicObject {
  type: 'customers';
  metadata: {
    full_name?: string;
    email?: string;
    phone?: string;
    address?: string;
    package?: Package;
    connection_status?: string;
    installation_date?: string;
  };
}

// Invoice type
export interface Invoice extends CosmicObject {
  type: 'invoices';
  metadata: {
    invoice_number?: string;
    customer?: Customer;
    amount?: number;
    billing_period?: string;
    due_date?: string;
    payment_status?: string;
  };
}

// Expense type
export interface Expense extends CosmicObject {
  type: 'expenses';
  metadata: {
    expense_title?: string;
    category?: string;
    amount?: number;
    description?: string;
    date?: string;
  };
}

// API response type
export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip: number;
}

// Type guards
export function isPackage(obj: CosmicObject): obj is Package {
  return obj.type === 'packages';
}

export function isCustomer(obj: CosmicObject): obj is Customer {
  return obj.type === 'customers';
}

export function isInvoice(obj: CosmicObject): obj is Invoice {
  return obj.type === 'invoices';
}

export function isExpense(obj: CosmicObject): obj is Expense {
  return obj.type === 'expenses';
}