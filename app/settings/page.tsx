
"use client";

import { FEATURES } from "@/lib/features";
import ThemedSelect from "@/components/themed-select";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/services/client";
import {
  ArrowLeft,
  Save,
  Plus,
  Pencil,
  Trash2,
  X,
  RefreshCw,
} from "lucide-react";

interface Profile {
  id: string;
  full_name: string | null;
  currency: string;
  timezone: string;
}

interface PaymentAccount {
  id: string;
  name: string;
  bank_name: string | null;
  account_type: string | null;
  opening_balance: number | null;
  is_active: boolean | null;
}

const inputClass =
  "w-full rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm text-gray-900 outline-none focus:border-blue-500";

export default function SettingsPage() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [accounts, setAccounts] = useState<PaymentAccount[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [accountFormOpen, setAccountFormOpen] = useState(false);
  const [editingAccount, setEditingAccount] =
    useState<PaymentAccount | null>(null);

  const [accountName, setAccountName] = useState("");
  const [bankName, setBankName] = useState("");
  const [accountType, setAccountType] = useState("bank");
  const [openingBalance, setOpeningBalance] = useState("");

  async function loadSettings() {
    try {
      setError("");

      const supabase = createClient();

      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError) throw authError;
      if (!user) throw new Error("You must be logged in.");

      const [profileResult, accountResult] = await Promise.all([
        supabase
          .from("profiles")
          .select("*")
          .eq("id", user.id)
          .single(),

        supabase
          .from("payment_accounts")
          .select("*")
          .eq("user_id", user.id)
          .order("created_at", { ascending: true }),
      ]);

      if (profileResult.error) throw profileResult.error;
      if (accountResult.error) throw accountResult.error;

      setProfile(profileResult.data);
      setAccounts(accountResult.data ?? []);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to load settings."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      void loadSettings();
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  async function saveProfile() {
    if (!profile) return;

    setSaving(true);
    setError("");
    setMessage("");

    try {
      const supabase = createClient();

      const { error: updateError } = await supabase
        .from("profiles")
        .update({
          full_name: profile.full_name,
          currency: profile.currency,
          timezone: profile.timezone,
        })
        .eq("id", profile.id);

      if (updateError) throw updateError;

      setMessage("Profile settings saved successfully.");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to save profile."
      );
    } finally {
      setSaving(false);
    }
  }

  function openAddAccount() {
    setEditingAccount(null);
    setAccountName("");
    setBankName("");
    setAccountType("bank");
    setOpeningBalance("");
    setAccountFormOpen(true);
    setMessage("");
    setError("");
  }

  function openEditAccount(account: PaymentAccount) {
    setEditingAccount(account);
    setAccountName(account.name);
    setBankName(account.bank_name || "");
    setAccountType(account.account_type || "bank");
    setOpeningBalance(
      account.opening_balance === null
        ? ""
        : String(account.opening_balance)
    );
    setAccountFormOpen(true);
    setMessage("");
    setError("");
  }

  async function saveAccount() {
    if (!accountName.trim()) {
      setError("Please enter an account name.");
      return;
    }

    if (
      openingBalance.trim() !== "" &&
      (!Number.isFinite(Number(openingBalance)) ||
        Number(openingBalance) < 0)
    ) {
      setError("Opening balance must be a valid non-negative amount.");
      return;
    }

    setSaving(true);
    setError("");
    setMessage("");

    try {
      const supabase = createClient();

      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError) throw authError;
      if (!user) throw new Error("You must be logged in.");

      const accountData = {
        name: accountName.trim(),
        bank_name: bankName.trim() || null,
        account_type: accountType,
        opening_balance:
          openingBalance.trim() === ""
            ? null
            : Number(openingBalance),
      };

      if (editingAccount) {
        const { error: updateError } = await supabase
          .from("payment_accounts")
          .update(accountData)
          .eq("id", editingAccount.id)
          .eq("user_id", user.id);

        if (updateError) throw updateError;
        setMessage("Payment account updated.");
      } else {
        const { error: insertError } = await supabase
          .from("payment_accounts")
          .insert({
            ...accountData,
            user_id: user.id,
            is_active: true,
          });

        if (insertError) throw insertError;
        setMessage("Payment account added.");
      }

      setAccountFormOpen(false);
      await loadSettings();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to save account."
      );
    } finally {
      setSaving(false);
    }
  }

  async function toggleAccount(account: PaymentAccount) {
    const supabase = createClient();

    setError("");
    setMessage("");

    const { error: updateError } = await supabase
      .from("payment_accounts")
      .update({ is_active: !account.is_active })
      .eq("id", account.id);

    if (updateError) {
      setError(updateError.message);
      return;
    }

    setMessage(
      account.is_active
        ? "Account deactivated."
        : "Account activated."
    );

    await loadSettings();
  }

  async function deleteAccount(account: PaymentAccount) {
    const confirmed = window.confirm(
      `Delete "${account.name}"? Transactions linked to this account will remain saved, but their account reference will be cleared.`
    );

    if (!confirmed) return;

    setError("");
    setMessage("");

    try {
      const supabase = createClient();

      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError) throw authError;
      if (!user) throw new Error("You must be logged in.");

      const { error: deleteError } = await supabase
        .from("payment_accounts")
        .delete()
        .eq("id", account.id)
        .eq("user_id", user.id);

      if (deleteError) throw deleteError;

      setMessage("Payment account deleted.");
      await loadSettings();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to delete account."
      );
    }
  }

  return (
    <main className="min-h-screen bg-[#F7F9FC] p-5 md:p-8">
      <div className="mx-auto max-w-5xl space-y-7">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <Link
              href="/"
              className="mb-3 inline-flex items-center gap-2 text-sm text-gray-500 hover:text-blue-600"
            >
              <ArrowLeft size={16} />
              Back to Overview
            </Link>

            <h1 className="text-2xl font-bold text-[#172B4D]">
              Settings
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Manage your profile and financial accounts.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setLoading(true);
              void loadSettings();
            }}
            disabled={loading}
            className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50"
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </header>

        {message && (
          <div className="rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
            {message}
          </div>
        )}

        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {FEATURES.appLock && (
          <section className="flex items-center justify-between gap-4 rounded-2xl border border-gray-100 bg-white p-5 md:p-6">
            <div>
              <h2 className="font-semibold text-gray-900">App lock</h2>
              <p className="mt-1 text-sm text-gray-500">PIN or Face ID on this device.</p>
            </div>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event("pb:lock"))}
              className="shrink-0 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50"
            >
              Manage
            </button>
          </section>
        )}

        {loading ? (
          <div className="rounded-2xl border border-gray-100 bg-white p-10 text-center text-gray-500">
            Loading settings...
          </div>
        ) : (
          <>
            <section className="rounded-2xl border border-gray-100 bg-white p-5 md:p-6">
              <h2 className="font-semibold text-gray-900">
                Profile & Preferences
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Your personal and regional preferences.
              </p>

              {profile && (
                <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={profile.full_name || ""}
                      onChange={(event) =>
                        setProfile({
                          ...profile,
                          full_name: event.target.value,
                        })
                      }
                      placeholder="Enter your name"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      Currency
                    </label>
                    <ThemedSelect
                      value={profile.currency}
                      onChange={(event) =>
                        setProfile({
                          ...profile,
                          currency: event.target.value,
                        })
                      }
                      className={inputClass}
                    >
                      <option value="INR">INR (₹) - Indian Rupee</option>
                      <option value="USD">USD ($) - US Dollar</option>
                      <option value="EUR">EUR (€) - Euro</option>
                      <option value="GBP">GBP (£) - British Pound</option>
                    </ThemedSelect>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      Timezone
                    </label>
                    <ThemedSelect
                      value={profile.timezone}
                      onChange={(event) =>
                        setProfile({
                          ...profile,
                          timezone: event.target.value,
                        })
                      }
                      className={inputClass}
                    >
                      <option value="Asia/Kolkata">
                        Asia/Kolkata (IST)
                      </option>
                      <option value="UTC">UTC</option>
                      <option value="Europe/London">
                        Europe/London
                      </option>
                      <option value="America/New_York">
                        America/New_York
                      </option>
                    </ThemedSelect>
                  </div>

                  <div className="flex items-end">
                    <button
                      type="button"
                      onClick={saveProfile}
                      disabled={saving}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
                    >
                      <Save size={16} />
                      {saving ? "Saving..." : "Save Preferences"}
                    </button>
                  </div>
                </div>
              )}
            </section>

            <section className="rounded-2xl border border-gray-100 bg-white p-5 md:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-semibold text-gray-900">
                    Payment Accounts
                  </h2>
                  <p className="mt-1 text-sm text-gray-500">
                    Manage the accounts used for your transactions.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={openAddAccount}
                  className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
                >
                  <Plus size={17} />
                  Add Account
                </button>
              </div>

              <div className="mt-6 space-y-3">
                {accounts.length === 0 ? (
                  <p className="rounded-xl bg-gray-50 p-6 text-center text-sm text-gray-500">
                    No payment accounts found.
                  </p>
                ) : (
                  accounts.map((account) => (
                    <div
                      key={account.id}
                      className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-gray-100 p-4"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-medium text-gray-900">
                            {account.name}
                          </h3>
                          <span
                            className={`rounded-full px-2 py-1 text-xs ${
                              account.is_active
                                ? "bg-green-50 text-green-700"
                                : "bg-gray-100 text-gray-500"
                            }`}
                          >
                            {account.is_active ? "Active" : "Inactive"}
                          </span>
                        </div>

                        <p className="mt-1 text-sm text-gray-500">
                          {[account.bank_name, account.account_type]
                            .filter(Boolean)
                            .join(" · ") || "Payment account"}
                        </p>

                        <p className="mt-1 text-xs text-gray-400">
                          Opening balance:{" "}
                          {account.opening_balance === null
                            ? "Not set"
                            : `₹${Number(account.opening_balance).toLocaleString("en-IN")}`}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => toggleAccount(account)}
                          className="rounded-lg border border-gray-200 px-3 py-2 text-xs text-gray-700 hover:bg-gray-50"
                        >
                          {account.is_active ? "Deactivate" : "Activate"}
                        </button>

                        <button
                          type="button"
                          onClick={() => openEditAccount(account)}
                          title="Edit account"
                          className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50"
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          type="button"
                          onClick={() => deleteAccount(account)}
                          title="Delete account"
                          className="rounded-lg border border-gray-200 p-2 text-red-500 hover:bg-red-50"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </section>

            <section className="rounded-2xl border border-gray-100 bg-white p-5 md:p-6">
              <h2 className="font-semibold text-gray-900">
                Application Information
              </h2>
              <div className="mt-4 space-y-3 text-sm text-gray-600">
                <div className="flex justify-between gap-3">
                  <span>Application</span>
                  <span className="font-medium text-gray-900">
                    Polarbear Finance
                  </span>
                </div>
                <div className="flex justify-between gap-3">
                  <span>Database</span>
                  <span className="font-medium text-gray-900">
                    Supabase
                  </span>
                </div>
                <div className="flex justify-between gap-3">
                  <span>Storage</span>
                  <span className="font-medium text-gray-900">
                    Cloud Database
                  </span>
                </div>
              </div>
            </section>
          </>
        )}
      </div>

      {accountFormOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">
                {editingAccount ? "Edit Account" : "Add Payment Account"}
              </h2>

              <button
                type="button"
                onClick={() => setAccountFormOpen(false)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={19} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Account Name *
                </label>
                <input
                  value={accountName}
                  onChange={(event) => setAccountName(event.target.value)}
                  placeholder="e.g. HDFC Savings"
                  className={inputClass}
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Bank / Provider
                </label>
                <input
                  value={bankName}
                  onChange={(event) => setBankName(event.target.value)}
                  placeholder="e.g. HDFC Bank"
                  className={inputClass}
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Account Type
                </label>
                <ThemedSelect
                  value={accountType}
                  onChange={(event) => setAccountType(event.target.value)}
                  className={inputClass}
                >
                  <option value="bank">Bank Account</option>
                  <option value="savings">Savings Account</option>
                  <option value="current">Current Account</option>
                  <option value="credit_card">Credit Card</option>
                  <option value="cash">Cash</option>
                  <option value="wallet">Digital Wallet</option>
                  <option value="other">Other</option>
                </ThemedSelect>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Opening Balance (₹)
                </label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={openingBalance}
                  onChange={(event) =>
                    setOpeningBalance(event.target.value)
                  }
                  placeholder="Leave blank if unknown"
                  className={inputClass}
                />
                <p className="mt-1 text-xs text-gray-400">
                  Enter the balance from the date you started tracking this account.
                </p>
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => setAccountFormOpen(false)}
                className="flex-1 rounded-xl border border-gray-200 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={saveAccount}
                disabled={saving}
                className="flex-1 rounded-xl bg-blue-600 py-3 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
              >
                {saving
                  ? "Saving..."
                  : editingAccount
                  ? "Update Account"
                  : "Save Account"}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
