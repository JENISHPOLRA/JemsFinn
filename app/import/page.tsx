
"use client";

import ThemedSelect from "@/components/themed-select";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/services/client";
import {
  ArrowLeft,
  Upload,
  CheckCircle2,
  AlertCircle,
  X,
} from "lucide-react";

interface Category {
  id: string;
  name: string;
  type: string;
}

interface PaymentAccount {
  id: string;
  name: string;
}

interface ImportedRow {
  date: string;
  merchant: string;
  amount: number;
  type: "income" | "expense";
  category: string;
  paymentMethod: string;
  reference: string;
  notes: string;
  status: "confirmed" | "review";
  error: string;
}

type ColumnMap = {
  date: number;
  merchant: number;
  amount: number;
  type: number;
  category: number;
  paymentMethod: number;
  reference: number;
};

const emptyMapping: ColumnMap = {
  date: -1,
  merchant: -1,
  amount: -1,
  type: -1,
  category: -1,
  paymentMethod: -1,
  reference: -1,
};

// --------------------------------------------------
// CSV PARSER
// --------------------------------------------------

function parseCSVLine(line: string, delimiter: string) {
  const values: string[] = [];
  let current = "";
  let insideQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];

    if (char === '"') {
      if (insideQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        insideQuotes = !insideQuotes;
      }
    } else if (char === delimiter && !insideQuotes) {
      values.push(current.trim());
      current = "";
    } else {
      current += char;
    }
  }

  values.push(current.trim());
  return values;
}

// --------------------------------------------------
// HEADER NORMALIZATION AND COLUMN DETECTION
// --------------------------------------------------

function normalizeHeader(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

function detectColumn(headers: string[], keywords: string[]) {
  const normalizedHeaders = headers.map(normalizeHeader);

  for (const keyword of keywords) {
    const index = normalizedHeaders.findIndex(
      (header) => header === keyword
    );

    if (index !== -1) return index;
  }

  for (const keyword of keywords) {
    const index = normalizedHeaders.findIndex(
      (header) => header.includes(keyword)
    );

    if (index !== -1) return index;
  }

  return -1;
}

// --------------------------------------------------
// DATE PARSER
// --------------------------------------------------

function formatImportedDate(
  year: number,
  month: number,
  day: number
) {
  const date = new Date(Date.UTC(year, month - 1, day));

  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    return "";
  }

  return [
    year,
    String(month).padStart(2, "0"),
    String(day).padStart(2, "0"),
  ].join("-");
}

function parseDate(value: string) {
  let input = value
    .trim()
    .replace(/^["']|["']$/g, "")
    .replace(/\uFEFF/g, "")
    .replace(/\u00A0/g, " ")
    .trim();

  if (!input) return "";

  const dateTimeSeparator = input.indexOf(",");

  if (dateTimeSeparator !== -1) {
    input = input.slice(0, dateTimeSeparator).trim();
  }

  // ISO: YYYY-MM-DD or YYYY/MM/DD
  const iso = input.match(
    /^(\d{4})[-/](\d{1,2})[-/](\d{1,2})/
  );

  if (iso) {
    return formatImportedDate(
      Number(iso[1]),
      Number(iso[2]),
      Number(iso[3])
    );
  }

  // Indian: DD/MM/YYYY, DD-MM-YYYY, DD.MM.YYYY
  const indian = input.match(
    /^(\d{1,2})[./-](\d{1,2})[./-](\d{2,4})/
  );

  if (indian) {
    const day = Number(indian[1]);
    const month = Number(indian[2]);
    let year = Number(indian[3]);

    if (year < 100) {
      year += 2000;
    }

    return formatImportedDate(year, month, day);
  }

  // Excel serial dates
  if (/^\d{5}(\.\d+)?$/.test(input)) {
    const serial = Math.floor(Number(input));

    if (serial <= 0) return "";

    const date = new Date(
      Date.UTC(1899, 11, 30) + serial * 86400000
    );

    return date.toISOString().slice(0, 10);
  }

  return "";
}

// --------------------------------------------------
// AMOUNT PARSER
// --------------------------------------------------

function parseAmount(value: string) {
  const cleaned = value
    .replace(/[₹$,\s]/g, "")
    .trim();

  if (/^\(.*\)$/.test(cleaned)) {
    const number = Number(cleaned.slice(1, -1));

    return Number.isFinite(number)
      ? -Math.abs(number)
      : NaN;
  }

  const number = Number(cleaned);

  return Number.isFinite(number) ? number : NaN;
}

// --------------------------------------------------
// DUPLICATE DETECTION HELPERS
// --------------------------------------------------

function normalizeReference(value: string | null | undefined) {
  return (value ?? "").trim().toLowerCase();
}

function normalizeText(value: string | null | undefined) {
  return (value ?? "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");
}

function toISTDate(value: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value.slice(0, 10);
  }

  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);

  const year = parts.find((part) => part.type === "year")?.value;
  const month = parts.find((part) => part.type === "month")?.value;
  const day = parts.find((part) => part.type === "day")?.value;

  return `${year}-${month}-${day}`;
}

function makeFingerprint(transaction: {
  date: string;
  merchant: string;
  amount: number;
  type: string;
  paymentMethod: string | null;
}) {
  return [
    transaction.date,
    normalizeText(transaction.merchant),
    Number(transaction.amount).toFixed(2),
    transaction.type.toLowerCase(),
    normalizeText(transaction.paymentMethod),
  ].join("|");
}

// --------------------------------------------------
// MAIN IMPORT PAGE
// --------------------------------------------------

export default function ImportPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [accounts, setAccounts] = useState<PaymentAccount[]>([]);
  const [selectedAccount, setSelectedAccount] = useState("");

  const [loading, setLoading] = useState(true);
  const [importing, setImporting] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [fileName, setFileName] = useState("");
  const [headers, setHeaders] = useState<string[]>([]);
  const [rawRows, setRawRows] = useState<string[][]>([]);
  const [rows, setRows] = useState<ImportedRow[]>([]);

  const [mapping, setMapping] = useState<ColumnMap>(emptyMapping);

  const [step, setStep] = useState<
    "upload" | "mapping" | "preview" | "done"
  >("upload");

  // ------------------------------------------------
  // LOAD CATEGORIES AND ACCOUNTS
  // ------------------------------------------------

  async function loadData() {
    try {
      const supabase = createClient();

      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError) throw authError;
      if (!user) throw new Error("You must be logged in.");

      const [categoryResult, accountResult] = await Promise.all([
        supabase
          .from("categories")
          .select("id, name, type")
          .eq("user_id", user.id),

        supabase
          .from("payment_accounts")
          .select("id, name")
          .eq("user_id", user.id)
          .eq("is_active", true),
      ]);

      if (categoryResult.error) throw categoryResult.error;
      if (accountResult.error) throw accountResult.error;

      setCategories(categoryResult.data ?? []);
      setAccounts(accountResult.data ?? []);

      if (accountResult.data?.length) {
        setSelectedAccount(accountResult.data[0].id);
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load import data."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      void loadData();
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  // ------------------------------------------------
  // READ CSV FILE
  // ------------------------------------------------

  async function handleFile(file: File) {
    setError("");
    setSuccess("");

    if (!file.name.toLowerCase().endsWith(".csv")) {
      setError("Please upload a CSV file.");
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setError("File size must be below 10 MB.");
      return;
    }

    try {
      const content = await file.text();

      if (content.trimStart().startsWith("{\\rtf")) {
        throw new Error(
          "This file is an RTF document, not a real CSV. Save it as plain text CSV and upload again."
        );
      }

      const cleanContent = content.replace(/^\uFEFF/, "");
      const firstLine = cleanContent.split(/\r?\n/)[0] || "";

      const delimiter = firstLine.includes("\t")
        ? "\t"
        : firstLine.includes(";") && !firstLine.includes(",")
          ? ";"
          : ",";

      const parsed = cleanContent
        .split(/\r?\n/)
        .filter((line) => line.trim() !== "")
        .map((line) => parseCSVLine(line, delimiter));

      if (parsed.length < 2) {
        throw new Error(
          "The CSV file does not contain transaction rows."
        );
      }

      const csvHeaders = parsed[0].map((header) =>
        header.replace(/^["']|["']$/g, "").trim()
      );

      const csvRows = parsed.slice(1);

      if (
        csvHeaders.length === 0 ||
        csvHeaders.every((header) => !header)
      ) {
        throw new Error("Could not identify CSV column headers.");
      }

      setFileName(file.name);
      setHeaders(csvHeaders);
      setRawRows(csvRows);

      const detectedMapping: ColumnMap = {
        date: detectColumn(csvHeaders, [
          "date",
          "transactiondate",
          "valuedate",
        ]),

        merchant: detectColumn(csvHeaders, [
          "merchant",
          "description",
          "narration",
          "particulars",
          "details",
        ]),

        amount: detectColumn(csvHeaders, [
          "amount",
          "transactionamount",
        ]),

        type: detectColumn(csvHeaders, [
          "type",
          "transactiontype",
          "drcr",
          "creditdebit",
        ]),

        category: detectColumn(csvHeaders, ["category"]),

        paymentMethod: detectColumn(csvHeaders, [
          "paymentmethod",
          "mode",
          "method",
        ]),

        reference: detectColumn(csvHeaders, [
          "reference",
          "utr",
          "refno",
          "upiid",
          "transactionreference",
        ]),
      };

      setMapping(detectedMapping);
      setStep("mapping");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to read CSV file."
      );
    }
  }

  // ------------------------------------------------
  // CREATE TRANSACTION PREVIEW
  // ------------------------------------------------

  function createPreview() {
    if (
      mapping.date < 0 ||
      mapping.merchant < 0 ||
      mapping.amount < 0
    ) {
      setError(
        "Date, Description and Amount columns are required."
      );
      return;
    }

    if (!selectedAccount) {
      setError("Please select a payment account.");
      return;
    }

    const parsedRows: ImportedRow[] = rawRows.map((raw) => {
      const get = (index: number) =>
        index >= 0 ? (raw[index] || "").trim() : "";

      const rawDate = get(mapping.date);
      const date = parseDate(rawDate);

      const merchant = get(mapping.merchant);
      const amountValue = parseAmount(get(mapping.amount));
      const typeValue = get(mapping.type).toLowerCase().trim();

      let type: "income" | "expense" = "expense";

      if (
        ["income", "credit", "cr", "deposit"].includes(typeValue)
      ) {
        type = "income";
      } else if (
        [
          "expense",
          "debit",
          "dr",
          "withdrawal",
          "payment",
        ].includes(typeValue)
      ) {
        type = "expense";
      } else if (amountValue < 0) {
        type = "expense";
      }

      const errors: string[] = [];

      if (!date) {
        errors.push(`Invalid date: ${rawDate || "empty"}`);
      }

      if (!merchant) {
        errors.push("Missing description");
      }

      if (
        !Number.isFinite(amountValue) ||
        amountValue === 0
      ) {
        errors.push("Invalid amount");
      }

      const amount = Math.abs(amountValue);

      return {
        date,
        merchant,
        amount,
        type,
        category: get(mapping.category),
        paymentMethod: get(mapping.paymentMethod),
        reference: get(mapping.reference),
        notes: "",
        status: errors.length ? "review" : "confirmed",
        error: errors.join(", "),
      };
    });

    setRows(parsedRows);
    setError("");
    setStep("preview");
  }

  // ------------------------------------------------
  // IMPORT TRANSACTIONS WITH DUPLICATE PROTECTION
  // ------------------------------------------------

  async function startImport() {
    const validRows = rows.filter((row) => !row.error);

    if (!validRows.length) {
      setError("There are no valid transactions to import.");
      return;
    }

    setImporting(true);
    setError("");
    setSuccess("");

    try {
      const supabase = createClient();

      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError) throw authError;
      if (!user) throw new Error("You must be logged in.");

      const categoryMap = new Map(
        categories.map((category) => [
          category.name.toLowerCase(),
          category,
        ])
      );

      // --------------------------------------------
      // FETCH ALL EXISTING TRANSACTIONS IN BATCHES
      // --------------------------------------------

      const existingReferences = new Set<string>();
      const existingFingerprints = new Set<string>();

      const pageSize = 1000;
      let start = 0;

      while (true) {
        const { data: existing, error: existingError } =
          await supabase
            .from("transactions")
            .select(
              "transaction_date, merchant, amount, type, payment_method, reference"
            )
            .eq("user_id", user.id)
            .range(start, start + pageSize - 1);

        if (existingError) throw existingError;

        const records = existing ?? [];

        for (const item of records) {
          const reference = normalizeReference(item.reference);

          if (reference) {
            existingReferences.add(reference);
          } else {
            existingFingerprints.add(
              makeFingerprint({
                date: toISTDate(item.transaction_date),
                merchant: item.merchant,
                amount: Number(item.amount),
                type: item.type,
                paymentMethod: item.payment_method,
              })
            );
          }
        }

        if (records.length < pageSize) break;

        start += pageSize;
      }

      // --------------------------------------------
      // DETECT DUPLICATES
      // --------------------------------------------

      const seenReferences = new Set<string>();
      const seenFingerprints = new Set<string>();

      let skipped = 0;

      const importRows = validRows.flatMap((row) => {
        const reference = normalizeReference(row.reference);

        const fingerprint = makeFingerprint({
          date: row.date,
          merchant: row.merchant,
          amount: row.amount,
          type: row.type,
          paymentMethod: row.paymentMethod,
        });

        if (reference) {
          if (
            existingReferences.has(reference) ||
            seenReferences.has(reference)
          ) {
            skipped++;
            return [];
          }

          seenReferences.add(reference);
        } else {
          if (
            existingFingerprints.has(fingerprint) ||
            seenFingerprints.has(fingerprint)
          ) {
            skipped++;
            return [];
          }

          seenFingerprints.add(fingerprint);
        }

        const matchingCategory = categoryMap.get(
          row.category.toLowerCase()
        );

        return [
          {
            user_id: user.id,

            transaction_date: `${row.date}T12:00:00+05:30`,

            merchant: row.merchant,
            amount: row.amount,
            type: row.type,

            category_id:
              matchingCategory?.type === row.type
                ? matchingCategory.id
                : null,

            payment_account_id: selectedAccount,
            payment_method: row.paymentMethod || null,
            bank: null,
            reference: row.reference.trim() || null,

            source: "csv",
            status: "confirmed",
            external_id: null,

            notes:
              row.category && !matchingCategory
                ? `Imported category: ${row.category}`
                : null,
          },
        ];
      });

      // --------------------------------------------
      // INSERT NEW TRANSACTIONS
      // --------------------------------------------

      let inserted = 0;

      if (importRows.length > 0) {
        const { error: insertError, data } = await supabase
          .from("transactions")
          .insert(importRows)
          .select("id");

        if (insertError) throw insertError;

        inserted = data?.length ?? importRows.length;
      }

      // --------------------------------------------
      // SAVE IMPORT LOG
      // --------------------------------------------

      const { error: logError } = await supabase
        .from("import_logs")
        .insert({
          user_id: user.id,
          source: "csv",
          file_name: fileName,
          total_records: rows.length,
          successful_records: inserted,
          failed_records:
            rows.length - validRows.length + skipped,
          status: "completed",
        });

      if (logError) {
        console.error(
          "Import log could not be saved:",
          logError.message
        );
      }

      setSuccess(
        `${inserted} transactions imported successfully. ${skipped} duplicates skipped. ${rows.length - validRows.length} invalid rows excluded.`
      );

      setStep("done");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Import failed."
      );
    } finally {
      setImporting(false);
    }
  }

  // ------------------------------------------------
  // RESET IMPORT
  // ------------------------------------------------

  function resetImport() {
    setFileName("");
    setHeaders([]);
    setRawRows([]);
    setRows([]);
    setMapping(emptyMapping);
    setStep("upload");
    setError("");
    setSuccess("");
  }

  // ------------------------------------------------
  // COLUMN MAPPING SELECT
  // ------------------------------------------------

  function mappingSelect(
    label: string,
    field: keyof ColumnMap,
    required = false
  ) {
    return (
      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700">
          {label} {required && "*"}
        </label>

        <ThemedSelect
          value={mapping[field]}
          onChange={(event) =>
            setMapping({
              ...mapping,
              [field]: Number(event.target.value),
            })
          }
          className="w-full rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm text-gray-900 outline-none focus:border-blue-500"
        >
          <option value={-1}>Do not import</option>

          {headers.map((header, index) => (
            <option key={index} value={index}>
              {header}
            </option>
          ))}
        </ThemedSelect>
      </div>
    );
  }

  const validCount = rows.filter((row) => !row.error).length;
  const invalidCount = rows.length - validCount;

  // ------------------------------------------------
  // PAGE UI
  // ------------------------------------------------

  return (
    <main className="min-h-screen bg-[#F7F9FC] p-5 md:p-8">
      <div className="mx-auto max-w-6xl space-y-7">
        <header>
          <Link
            href="/"
            className="mb-3 inline-flex items-center gap-2 text-sm text-gray-500 hover:text-blue-600"
          >
            <ArrowLeft size={16} />
            Back to Overview
          </Link>

          <h1 className="text-2xl font-bold text-[#172B4D]">
            Import Transactions
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Import bank transactions from a CSV file.
          </p>
        </header>

        {error && (
          <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            <AlertCircle size={18} className="mt-0.5 shrink-0" />
            {error}
          </div>
        )}

        {success && (
          <div className="flex items-start gap-2 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
            <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
            {success}
          </div>
        )}

        {loading ? (
          <div className="rounded-2xl border border-gray-100 bg-white p-10 text-center text-gray-500">
            Loading...
          </div>
        ) : (
          <>
            {/* UPLOAD STEP */}

            {step === "upload" && (
              <section className="rounded-2xl border border-gray-100 bg-white p-6 md:p-8">
                <div className="mb-6">
                  <h2 className="font-semibold text-gray-900">
                    Upload CSV File
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    Choose a bank statement exported as a CSV file.
                  </p>
                </div>

                <div className="mb-5">
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Payment Account
                  </label>

                  <ThemedSelect
                    value={selectedAccount}
                    onChange={(event) =>
                      setSelectedAccount(event.target.value)
                    }
                    className="w-full rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm text-gray-900 outline-none focus:border-blue-500"
                  >
                    <option value="">Select an account</option>

                    {accounts.map((account) => (
                      <option key={account.id} value={account.id}>
                        {account.name}
                      </option>
                    ))}
                  </ThemedSelect>
                </div>

                <label className="flex cursor-pointer flex-col items-center rounded-2xl border-2 border-dashed border-blue-200 bg-blue-50/40 px-6 py-12 text-center transition hover:border-blue-400 hover:bg-blue-50">
                  <span className="rounded-2xl bg-white p-4 text-blue-600 shadow-sm">
                    <Upload size={28} />
                  </span>

                  <span className="mt-4 font-semibold text-gray-900">
                    Choose a CSV file
                  </span>

                  <span className="mt-1 text-sm text-gray-500">
                    Maximum file size: 10 MB
                  </span>

                  <input
                    type="file"
                    accept=".csv,text/csv"
                    className="hidden"
                    onChange={(event) => {
                      const file = event.target.files?.[0];

                      if (file) {
                        void handleFile(file);
                      }

                      event.currentTarget.value = "";
                    }}
                  />
                </label>

                <div className="mt-5 rounded-xl bg-gray-50 p-4 text-sm text-gray-600">
                  <p className="font-medium text-gray-800">
                    Required CSV columns
                  </p>

                  <p className="mt-1">
                    Date, Description and Amount.
                  </p>

                  <p className="mt-2 text-xs text-gray-500">
                    Optional columns: Type, Category, Payment Method and
                    Reference. Indian dates such as DD/MM/YYYY are supported.
                  </p>
                </div>
              </section>
            )}

            {/* MAPPING STEP */}

            {step === "mapping" && (
              <section className="rounded-2xl border border-gray-100 bg-white p-6">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="font-semibold text-gray-900">
                      Map CSV Columns
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                      {fileName} · {rawRows.length} rows
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={resetImport}
                    className="flex items-center gap-2 text-sm text-gray-500 hover:text-red-600"
                  >
                    <X size={16} />
                    Cancel
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {mappingSelect("Date", "date", true)}
                  {mappingSelect("Description / Merchant", "merchant", true)}
                  {mappingSelect("Amount", "amount", true)}
                  {mappingSelect("Transaction Type", "type")}
                  {mappingSelect("Category", "category")}
                  {mappingSelect("Payment Method", "paymentMethod")}
                  {mappingSelect("Reference / UTR", "reference")}
                </div>

                <div className="mt-6 overflow-x-auto rounded-xl border border-gray-100">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-gray-50 text-gray-500">
                      <tr>
                        {headers.map((header, index) => (
                          <th
                            key={index}
                            className="px-3 py-3 font-medium"
                          >
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>

                    <tbody>
                      {rawRows.slice(0, 3).map((row, index) => (
                        <tr
                          key={index}
                          className="border-t border-gray-100"
                        >
                          {headers.map((_, columnIndex) => (
                            <td
                              key={columnIndex}
                              className="px-3 py-3 text-gray-700"
                            >
                              {row[columnIndex] || "—"}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <button
                  type="button"
                  onClick={createPreview}
                  className="mt-6 rounded-xl bg-blue-600 px-5 py-3 text-sm font-medium text-white hover:bg-blue-700"
                >
                  Preview Transactions
                </button>
              </section>
            )}

            {/* PREVIEW STEP */}

            {step === "preview" && (
              <section className="rounded-2xl border border-gray-100 bg-white p-6">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="font-semibold text-gray-900">
                      Review Import
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                      Check your records before importing.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setStep("mapping")}
                    className="text-sm text-blue-600 hover:underline"
                  >
                    Back to Mapping
                  </button>
                </div>

                <div className="mb-5 grid grid-cols-2 gap-3 md:grid-cols-3">
                  <div className="rounded-xl bg-gray-50 p-4">
                    <p className="text-xs text-gray-500">Total Rows</p>
                    <p className="mt-1 text-xl font-bold text-gray-900">
                      {rows.length}
                    </p>
                  </div>

                  <div className="rounded-xl bg-green-50 p-4">
                    <p className="text-xs text-green-700">Valid</p>
                    <p className="mt-1 text-xl font-bold text-green-700">
                      {validCount}
                    </p>
                  </div>

                  <div className="rounded-xl bg-amber-50 p-4">
                    <p className="text-xs text-amber-700">Invalid</p>
                    <p className="mt-1 text-xl font-bold text-amber-700">
                      {invalidCount}
                    </p>
                  </div>
                </div>

                <div className="overflow-x-auto rounded-xl border border-gray-100">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-gray-50 text-xs text-gray-500">
                      <tr>
                        <th className="px-4 py-3">Date</th>
                        <th className="px-4 py-3">Description</th>
                        <th className="px-4 py-3">Type</th>
                        <th className="px-4 py-3">Amount</th>
                        <th className="px-4 py-3">Status</th>
                      </tr>
                    </thead>

                    <tbody>
                      {rows.map((row, index) => (
                        <tr
                          key={index}
                          className="border-t border-gray-100"
                        >
                          <td className="whitespace-nowrap px-4 py-3 text-gray-700">
                            {row.date || "—"}
                          </td>

                          <td className="px-4 py-3 text-gray-900">
                            {row.merchant || "—"}

                            {row.error && (
                              <p className="mt-1 text-xs text-red-600">
                                {row.error}
                              </p>
                            )}
                          </td>

                          <td className="px-4 py-3 capitalize text-gray-700">
                            {row.type}
                          </td>

                          <td className="whitespace-nowrap px-4 py-3 text-gray-900">
                            ₹
                            {Number(row.amount || 0).toLocaleString("en-IN")}
                          </td>

                          <td className="px-4 py-3">
                            <span
                              className={`rounded-full px-2 py-1 text-xs ${
                                row.error
                                  ? "bg-red-50 text-red-700"
                                  : "bg-green-50 text-green-700"
                              }`}
                            >
                              {row.error ? "Invalid" : "Ready"}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={startImport}
                    disabled={importing || validCount === 0}
                    className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
                  >
                    {importing
                      ? "Importing..."
                      : `Import ${validCount} Transactions`}
                  </button>

                  <button
                    type="button"
                    onClick={resetImport}
                    className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                </div>
              </section>
            )}

            {/* DONE STEP */}

            {step === "done" && (
              <section className="rounded-2xl border border-gray-100 bg-white p-10 text-center">
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-50 text-green-600">
                  <CheckCircle2 size={32} />
                </span>

                <h2 className="mt-5 text-xl font-bold text-gray-900">
                  Import Completed
                </h2>

                <p className="mt-2 text-sm text-gray-500">
                  Your imported transactions have been saved to Supabase.
                </p>

                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={resetImport}
                    className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-medium text-white hover:bg-blue-700"
                  >
                    Import Another File
                  </button>

                  <Link
                    href="/transactions"
                    className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50"
                  >
                    View Transactions
                  </Link>
                </div>
              </section>
            )}
          </>
        )}
      </div>
    </main>
  );
}
