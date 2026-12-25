import { Wallet, Save, X } from "lucide-react";

export default function MonthlyBalanceModal(props: any) {
  const {
    showBalanceModal, monthlyBalance, activeMonth, getMonthLabel, money,
    setShowBalanceModal, canEnterMonthlyBalance, monthlyBalanceDraft,
    setMonthlyBalanceDraft, balanceMessage, savingMonthlyBalance,
    saveMonthlyBalance, currentMonth
  } = props;

  if (!showBalanceModal) return null;

  return (
    <div className="pb-dialog fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-[430px] rounded-2xl bg-white p-6 shadow-xl">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF2FF] text-[#477FCE]">
              <Wallet size={20} />
            </div>
            <h3 className="mt-4 text-lg font-bold text-[#202B3C]">
              {monthlyBalance === null ? "Set monthly balance" : "Monthly balance"}
            </h3>
            <p className="mt-1 text-sm text-[#8995A6]">
              {getMonthLabel(activeMonth)}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowBalanceModal(false)}
            className="rounded-lg p-2 text-[#8995A6] hover:bg-[#F3F5F8]"
          >
            <X size={19} />
          </button>
        </div>

        {monthlyBalance !== null ? (
          <div className="mt-6 space-y-4">
            <div className="rounded-xl bg-[#F7F9FC] p-4">
              <p className="text-xs text-[#8995A6]">Saved monthly balance</p>
              <p className="mt-1 text-xl font-bold text-[#202B3C]">
                {money(monthlyBalance)}
              </p>
            </div>
            <p className="text-xs leading-5 text-[#7189A7]">
              This month balance has been saved and locked. It cannot be edited or replaced.
              You can enter a new balance when the next month begins.
            </p>
            <button
              type="button"
              onClick={() => setShowBalanceModal(false)}
              className="w-full rounded-xl border border-[#E3E9F2] px-4 py-3 text-sm font-medium text-[#344054] hover:bg-[#F7F9FC]"
            >
              Close
            </button>
          </div>
        ) : canEnterMonthlyBalance ? (
          <>
            <label className="mb-2 mt-6 block text-xs font-medium text-[#68778B]">
              Monthly balance
            </label>
            <div className="flex items-center rounded-xl border border-[#E3E9F2] px-4">
              <span className="mr-2 text-sm text-[#8995A6]">₹</span>
              <input
                type="number"
                min="0"
                step="0.01"
                autoFocus
                value={monthlyBalanceDraft}
                onChange={(event) => setMonthlyBalanceDraft(event.target.value)}
                placeholder="Enter monthly balance"
                className="w-full py-3 text-sm text-[#202B3C] outline-none"
              />
            </div>

            <p className="mt-2 text-xs leading-5 text-[#98A2B1]">
              This amount stays fixed for the entire month. Transactions will not change it.
              Once saved, it cannot be edited.
            </p>

            {balanceMessage && (
              <p className="mt-3 text-xs text-red-500">{balanceMessage}</p>
            )}

            <button
              type="button"
              onClick={saveMonthlyBalance}
              disabled={savingMonthlyBalance}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-4 py-3 text-sm font-medium text-white transition hover:bg-blue-700 disabled:opacity-60"
            >
              <Save size={16} />
              {savingMonthlyBalance ? "Saving..." : "Save monthly balance"}
            </button>
          </>
        ) : (
          <div className="mt-6 space-y-4">
            <div className="rounded-xl bg-[#F7F9FC] p-4">
              <p className="text-sm font-medium text-[#344054]">
                {activeMonth < currentMonth
                  ? "No monthly balance was recorded for this month."
                  : "You can enter this month's balance when the month begins."}
              </p>
            </div>
            <p className="text-xs leading-5 text-[#7189A7]">
              Monthly balances can only be entered once, during their respective month.
              Previous months cannot be changed retrospectively.
            </p>
            <button
              type="button"
              onClick={() => setShowBalanceModal(false)}
              className="w-full rounded-xl border border-[#E3E9F2] px-4 py-3 text-sm font-medium text-[#344054] hover:bg-[#F7F9FC]"
            >
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
