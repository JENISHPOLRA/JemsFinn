
export interface Profile {
  id: string;
  full_name: string | null;
  currency: string;
  timezone: string;
  created_at: string | null;
}

export interface Category {
  id: string;
  user_id: string;
  name: string;
  type: string;
  color: string | null;
  icon: string | null;
  created_at: string | null;
}

export interface PaymentAccount {
  id: string;
  user_id: string;
  name: string;
  bank_name: string | null;
  account_type: string | null;
  opening_balance: number | null;
  is_active: boolean | null;
  created_at: string | null;
}

export interface Transaction {
  id: string;
  user_id: string;
  transaction_date: string;
  merchant: string;
  amount: number;
  type: string;
  category_id: string | null;
  payment_account_id: string | null;
  payment_method: string | null;
  bank: string | null;
  reference: string | null;
  source: string;
  status: string;
  external_id: string | null;
  notes: string | null;
  created_at: string | null;
  updated_at: string | null;
}

export interface ImportLog {
  id: string;
  user_id: string;
  source: string;
  file_name: string | null;
  total_records: number | null;
  successful_records: number | null;
  failed_records: number | null;
  status: string | null;
  created_at: string | null;
}

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: Profile;
      };
      categories: {
        Row: Category;
      };
      payment_accounts: {
        Row: PaymentAccount;
      };
      transactions: {
        Row: Transaction;
      };
      import_logs: {
        Row: ImportLog;
      };
    };
  };
}
