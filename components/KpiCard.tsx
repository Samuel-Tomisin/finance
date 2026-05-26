"use client";

import { Database, FileText, Circle, TrendingUp } from "lucide-react";

// ─── Types ───────────────────────────────────────────────────────────────────

interface KpiCardProps {
  title: string;
  value: string;
  change: string;
  changePositive: boolean;
  icon: React.ReactNode;
  dark?: boolean;
}

// ─── KPI Card ────────────────────────────────────────────────────────────────

function KpiCard({ title, value, change, changePositive, icon, dark = false }: KpiCardProps) {
  return (
    <div
      className={`
        relative flex flex-col justify-between
        rounded-2xl p-5 min-h-[140px] w-full flex-1
        transition-shadow duration-200 hover:shadow-md
        ${dark
          ? "bg-gray-900 text-white"
          : "bg-white border border-gray-100 text-gray-900"
        }
      `}
    >
      {/* ── Top row: title + icon ── */}
      <div className="flex items-start justify-between gap-2">
        <p
          className={`text-sm font-medium leading-snug ${
            dark ? "text-gray-400" : "text-gray-500"
          }`}
        >
          {title}
        </p>

        {/* Icon badge */}
        <div
          className={`
            flex-shrink-0 w-9 h-9 flex items-center justify-center rounded-xl
            ${dark
              ? "bg-white/10 text-white"
              : "bg-gray-100 text-gray-500"
            }
          `}
        >
          {icon}
        </div>
      </div>

      {/* ── Bottom: value + change ── */}
      <div className="mt-4">
        <p
          className={`text-[1.55rem] font-bold leading-none tracking-tight ${
            dark ? "text-white" : "text-gray-900"
          }`}
        >
          {value}
        </p>

        <p
          className={`flex items-center gap-1 text-xs font-medium mt-2 ${
            changePositive ? "text-green-500" : "text-red-400"
          }`}
        >
          <TrendingUp size={10} strokeWidth={2.5} />
          {change}
        </p>
      </div>
    </div>
  );
}

// ─── KPI Data ────────────────────────────────────────────────────────────────
const kpiData: KpiCardProps[] = [
  {
    title: "Avg. Order Value",
    value: "$72.98",
    change: "+3.16% from last month",
    changePositive: true,
    icon: <Database size={17} strokeWidth={1.75} />,
    dark: true,
  },
  {
    title: "Total Orders",
    value: "$2,219",
    change: "+1.18% from last month",
    changePositive: true,
    icon: <FileText size={17} strokeWidth={1.75} />,
    dark: false,
  },
  {
    title: "Lifetime Value",
    value: "$560",
    change: "+2.42% from last month",
    changePositive: true,
    icon: <Circle size={17} strokeWidth={1.75} />,
    dark: false,
  },
];

// ─── Welcome Section ─────────────────────────────────────────────────────────

export default function WelcomeSection() {
  return (
    <section className="w-[1120px] space-y-6 pl-5">

      {/* ── Welcome heading ── */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight pt-7">
          Welcome back, Samuel!
        </h1>
        <p className="text-sm text-gray-400 mt-1">
          Here's your current sales overview
        </p>
      </div>

      {/* ── KPI Cards grid ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {kpiData.map((card) => (
          <KpiCard key={card.title} {...card} />
        ))}
      </div>

    </section>
  );
}

