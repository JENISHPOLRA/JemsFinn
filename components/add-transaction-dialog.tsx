
"use client";

import ThemedSelect from "@/components/themed-select";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { createClient } from "@/lib/services/client";

interface Category {
  id: string;
  name: string;
  type: string;
}

interface PaymentAccount {
  id: string;
  name: string;
  bank_name: string | null;
  is_active: boolean | null;
}

interface AddTransactionDialogProps {
  onClose: () => void;
  onSuccess: () => void;
}

export default function AddTransactionDialog({
  onClose,
  onSuccess,
}: AddTransactionDialogProps) {
  const supabase = createClient();

  const [type, setType] = useState<"expense" | "income">("expense");
  const [merchant, setMerchant] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState(
    new Date().toLocaleDateString("en-CA", {
      timeZone: "Asia/Kolkata",
    })
  );
  const [categoryId, setCategoryId] = useState("");
  const [accountId, setAccountId] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("UPI");
  const [notes, setNotes] = useState("");

  const [categories, setCategories] = useState<Category[]>([]);
  const [accounts, setAccounts] = useState<PaymentAccount[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadOptions() {
      setLoading(true);

      const [categoryResult, accountResult] = await Promise.all([
        supabase
          .from("categories")
          .select("id, name, type")
          .order("name"),

        supabase
          .from("payment_accounts")
          .select("id, name, bank_name, is_active")
          .order("name"),
      ]);

      if (categoryResult.error) {
        setError(categoryResult.error.message);
      } else {
        setCategories(categoryResult.data ?? []);
      }

      if (accountResult.error) {
        setError(accountResult.error.message);
      } else {
        setAccounts(
          (accountResult.data ?? []).filter(
            (account) => account.is_active !== false
          )
        );
      }

      setLoading(false);
    }

    loadOptions();
  }, []);

  const filteredCategories = categories.filter(
    (category) => category.type === type
  );

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const numericAmount = Number(amount);

    if (!merchant.trim()) {
      setError("Please enter a description or merchant name.");
      return;
    }

    if (!numericAmount || numericAmount <= 0) {
      setError("Please enter a valid amount.");
      return;
    }

    if (!date) {
      setError("Please select a transaction date.");
      return;
    }

    setSaving(true);

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      setError(authError?.message ?? "Please log in again.");
      setSaving(false);
      return;
    }

    const selectedAccount = accounts.find(
      (account) => account.id === accountId
    );

    const { error: insertError } = await supabase
      .from("transactions")
      .insert({
        user_id: user.id,
        transaction_date: new Date(
          `${date}T12:00:00+05:30`
        ).toISOString(),
        merchant: merchant.trim(),
        amount: numericAmount,
        type,
        category_id: categoryId || null,
        payment_account_id: accountId || null,
        payment_method: paymentMethod,
        bank: selectedAccount?.bank_name ?? null,
        source: "manual",
        status: "confirmed",
        reference: null,
        external_id: null,
        notes: notes.trim() || null,
      });

    if (insertError) {
      setError(insertError.message);
      setSaving(false);
      return;
    }

    setSaving(false);
    onSuccess();
    onClose();
  }

  return (
    <div className="pb-dialog fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-lg rounded-2xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-[#E9EDF3] px-6 py-5">
          <div>
            <h2 className="text-lg font-semibold text-black">
              Add transaction
            </h2>
            <p className="mt-1 text-sm text-black">
              Record your income or expense.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-black hover:bg-gray-100"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-6 text-black">
          <div className="grid grid-cols-2 gap-3 rounded-xl bg-gray-100 p-1">
            <button
              type="button"
              onClick={() => {
                setType("expense");
                setCategoryId("");
              }}
              className={`rounded-lg py-2.5 text-sm font-medium transition ${
                type === "expense"
                  ? "bg-white text-red-600 shadow-sm"
                  : "text-black"
              }`}
            >
              Expense
            </button>

            <button
              type="button"
              onClick={() => {
                setType("income");
                setCategoryId("");
              }}
              className={`rounded-lg py-2.5 text-sm font-medium transition ${
                type === "income"
                  ? "bg-white text-green-600 shadow-sm"
                  : "text-black"
              }`}
            >
              Income
            </button>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-black">
              Amount (₹)
            </label>
            <input
              type="number"
              min="0.01"
              step="0.01"
              required
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
              placeholder="0.00"
              className="w-full rounded-xl border border-gray-200 px-4 py-3 text-lg font-semibold text-black placeholder:text-gray-500 outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-black">
              Description / Merchant
            </label>
            <input
              type="text"
              required
              value={merchant}
              onChange={(event) => setMerchant(event.target.value)}
              placeholder="e.g. Grocery shopping, Salary"
              className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-black placeholder:text-gray-500 outline-none focus:border-blue-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-2 block text-sm font-medium text-black">
                Date
              </label>
              <input
                type="date"
                required
                value={date}
                onChange={(event) => setDate(event.target.value)}
                className="w-full rounded-xl border border-gray-200 px-3 py-3 text-sm text-black outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-black">
                Category
              </label>
              <ThemedSelect
                value={categoryId}
                onChange={(event) => setCategoryId(event.target.value)}
                className="w-full rounded-xl border border-gray-200 px-3 py-3 text-sm text-black outline-none focus:border-blue-500"
                disabled={loading}
              >
                <option value="">Select category</option>
                {filteredCategories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </ThemedSelect>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-2 block text-sm font-medium text-black">
                Payment account
              </label>
              <ThemedSelect
                value={accountId}
                onChange={(event) => setAccountId(event.target.value)}
                className="w-full rounded-xl border border-gray-200 px-3 py-3 text-sm text-black outline-none focus:border-blue-500"
                disabled={loading}
              >
                <option value="">Select account</option>
                {accounts.map((account) => (
                  <option key={account.id} value={account.id}>
                    {account.name}
                  </option>
                ))}
              </ThemedSelect>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-black">
                Payment method
              </label>
              <ThemedSelect
                value={paymentMethod}
                onChange={(event) => setPaymentMethod(event.target.value)}
                className="w-full rounded-xl border border-gray-200 px-3 py-3 text-sm text-black outline-none focus:border-blue-500"
              >
                <option value="UPI">UPI</option>
                <option value="Debit Card">Debit Card</option>
                <option value="Credit Card">Credit Card</option>
                <option value="Bank Transfer">Bank Transfer</option>
                <option value="Cash">Cash</option>
                <option value="Other">Other</option>
              </ThemedSelect>
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-black">
              Notes (optional)
            </label>
            <textarea
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              placeholder="Add any additional details..."
              rows={2}
              className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm text-black placeholder:text-gray-500 outline-none focus:border-blue-500"
            />
          </div>

          {error && (
            <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
              {error}
            </p>
          )}

          <div className="flex justify-end gap-3 border-t border-[#E9EDF3] pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-gray-200 px-5 py-2.5 text-sm font-medium text-black hover:bg-gray-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={saving || loading}
              className="rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving ? "Saving..." : "Save transaction"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
