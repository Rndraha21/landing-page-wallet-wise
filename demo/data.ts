import { DEFAULT_CATEGORY_IDS as ids } from "@app/utils/transactionCategories";

const prefix = "walletwise-demo-v1:";
export const storage = {
  getItem: (key: string) => localStorage.getItem(prefix + key),
  setItem: (key: string, value: string) =>
    localStorage.setItem(prefix + key, value),
  removeItem: (key: string) => localStorage.removeItem(prefix + key),
};
export function reset() {
  for (const key of Object.keys(localStorage))
    if (key.startsWith(prefix)) localStorage.removeItem(key);
}
export function seed() {
  if (storage.getItem("ready")) return;
  const now = new Date();
  const month = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
  const date = (days: number) => {
    const d = new Date(now);
    d.setDate(Math.max(1, d.getDate() + days));
    if (days < 0) d.setHours(0, 0, 0, 0);
    return d.toISOString();
  };
  const put = (key: string, value: unknown) =>
    storage.setItem("walletwise_" + key, JSON.stringify(value));
  const profile = { name: "Kamu", avatar: "../default-avatar.avif" };
  put("profile_dev", profile);
  put("profile", profile);
  put("onboarding_done", true);
  storage.setItem("walletwise-theme", "light");
  const wallets = [
    ["BCA", "bank", 0],
    ["DANA", "ewallet", 400000],
    ["Tunai", "cash", 200000],
  ].map(([name, type, initialBalance], i) => ({
    id: "wallet-" + i,
    name,
    type,
    initialBalance,
    createdAt: date(-15),
  }));
  put("wallets_dev", wallets);
  const entries = [
    ["Makan siang", "Makanan", 40000, 1, 0, ids.expense.food],
    ["Kopi susu", "Makanan", 20000, 2, -1, ids.expense.food],
    ["Transport", "Transport", 60000, 1, -2, ids.expense.transport],
    ["Belanja bulanan", "Belanja", 150000, 0, -4, ids.expense.shopping],
    ["Sewa kos", "Tagihan", 750000, 0, -6, ids.expense.bills],
    ["Uang bulanan", "Gaji", 3000000, 0, -9, ids.income.salary],
  ] as const;
  put(
    "transactions_dev",
    entries.map(([note, category, amount, w, days, categoryId], i) => ({
      id: "tx-" + i,
      title: note,
      note,
      category,
      amount,
      categoryId,
      type: i === 5 ? "income" : "expense",
      walletId: wallets[w].id,
      paymentMethod: wallets[w].name,
      createdAt: date(days),
      items: [],
    })),
  );
  put("monthly_budgets_v1", [
    {
      month,
      totalLimit: 1500000,
      categoryLimits: [
        { categoryId: ids.expense.food, limitAmount: 250000 },
        { categoryId: ids.expense.transport, limitAmount: 100000 },
        { categoryId: ids.expense.shopping, limitAmount: 200000 },
      ],
    },
  ]);
  const due = new Date(now);
  due.setDate(due.getDate() + 12);
  const dueDate = [
    due.getFullYear(),
    String(due.getMonth() + 1).padStart(2, "0"),
    String(due.getDate()).padStart(2, "0"),
  ].join("-");
  put("debts_dev", [
    {
      id: "debt-1",
      title: "Buku kuliah",
      description: "",
      amount: 180000,
      lender: "Dina",
      dueDate,
      createdAt: date(-4),
      penaltyPolicy: null,
    },
  ]);
  put("debt_installments_dev", [
    { id: "inst-1", debtId: "debt-1", sequence: 1, amount: 180000, dueDate },
  ]);
  storage.setItem("ready", "1");
}
