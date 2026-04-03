interface SummaryCardProps {
  title: string;
  value: number;
  type: "income" | "expense" | "balance";
}

export default function SummaryCard({ title, value, type }: SummaryCardProps) {
  const formattedValue = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

  const styles = {
    balance: "bg-slate-900 text-white min-w-[85%] sm:min-w-0",
    income: "bg-white text-slate-900 border-slate-100 min-w-[85%] sm:min-w-0",
    expense: "bg-white text-slate-900 border-slate-100 min-w-[85%] sm:min-w-0",
  };

  const icons = { balance: "💳", income: "💰", expense: "🛒" };

  return (
    <div className={`rounded-3xl p-6 border shadow-sm snap-center transition-transform active:scale-[0.98] flex-shrink-0 ${styles[type]}`}>
      <div className="flex justify-between items-start">
        <span className="text-xs font-bold uppercase tracking-wider opacity-60">
          {title}
        </span>
        <span className="text-xl">{icons[type]}</span>
      </div>
      <h2 className="text-2xl font-bold mt-4 tracking-tight sm:text-3xl">
        {formattedValue}
      </h2>
    </div>
  );
}