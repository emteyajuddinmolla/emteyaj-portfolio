import { Check, ChevronDown } from "lucide-react";
import { BrowserFrame } from "@/components/ui/BrowserFrame";
import { cn } from "@/lib/utils";

const sidebarItems = ["Overview", "Invoices", "Customers", "Reports", "Settings"];

const kpis = [
  { label: "MRR", value: "$48,290", delta: "+8.2%", positive: true },
  { label: "Active subs", value: "1,284", delta: "+3.1%", positive: true },
  { label: "Overdue", value: "12", delta: "−4", positive: true },
];

const bars = [42, 55, 48, 66, 62, 78, 72, 85, 80, 94, 88, 102];
const months = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];

const invoices = [
  { customer: "Northwind Co.", amount: "$2,400", status: "Paid", tone: "success" },
  { customer: "Harbor Labs", amount: "$1,150", status: "Open", tone: "neutral" },
  { customer: "Field & Co.", amount: "$860", status: "Overdue", tone: "danger" },
];

/**
 * Decorative product mockup for the hero. Purely illustrative — sample data,
 * no real customers. Hidden from assistive tech behind a single description.
 */
export function HeroVisual() {
  return (
    <div
      role="img"
      aria-label="Preview of a sample web application dashboard showing revenue metrics, a monthly revenue chart and recent invoices"
      className="relative mx-auto w-full max-w-[560px] lg:max-w-none"
    >
      <div aria-hidden="true" className="absolute -inset-5 -z-10 rounded-[2.25rem] bg-gradient-to-br from-accent/[0.09] via-transparent to-transparent" />
      <div aria-hidden="true" className="absolute -right-6 -top-10 -z-10 h-48 w-48 rounded-full bg-accent/[0.08] blur-3xl" />

      <div aria-hidden="true">
        <BrowserFrame url="app.ledgerly.dev/overview" className="shadow-window">
          <div className="flex h-[380px] bg-[#FCFCFA] sm:h-[410px]">
            {/* Sidebar */}
            <aside className="hidden w-[128px] shrink-0 flex-col border-r border-line bg-[#F8F8F5] p-3 sm:flex">
              <div className="flex items-center gap-1.5 px-1">
                <span className="flex h-5 w-5 items-center justify-center rounded-md bg-ink text-[9px] font-semibold text-white">
                  L
                </span>
                <span className="text-[11px] font-semibold tracking-tight text-ink">Ledgerly</span>
              </div>
              <div className="mt-5 space-y-0.5">
                {sidebarItems.map((item, index) => (
                  <div
                    key={item}
                    className={cn(
                      "flex items-center gap-2 rounded-md px-2 py-1.5 text-[10px]",
                      index === 0
                        ? "bg-white font-medium text-ink shadow-card"
                        : "text-muted",
                    )}
                  >
                    <span
                      className={cn(
                        "h-1.5 w-1.5 rounded-[2px]",
                        index === 0 ? "bg-accent" : "bg-line-strong",
                      )}
                    />
                    {item}
                  </div>
                ))}
              </div>
              <div className="mt-auto rounded-lg border border-line bg-white p-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[8px] uppercase tracking-wider text-muted">
                    API
                  </span>
                  <span className="flex items-center gap-1 text-[9px] font-medium text-success">
                    <span className="h-1 w-1 rounded-full bg-success" />
                    200 OK
                  </span>
                </div>
              </div>
            </aside>

            {/* Main panel */}
            <div className="min-w-0 flex-1 overflow-hidden p-4 sm:p-5">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-muted">
                    Workspace / Overview
                  </p>
                  <p className="mt-1 font-display text-[16px] font-semibold tracking-tight text-ink sm:text-[18px]">
                    Revenue overview
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-1 rounded-md border border-line bg-white px-2 py-1 text-[9px] text-ink-soft">
                  Last 6 months
                  <ChevronDown className="h-2.5 w-2.5" />
                </div>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2">
                {kpis.map((kpi) => (
                  <div key={kpi.label} className="rounded-lg border border-line bg-white p-2.5">
                    <p className="font-mono text-[8px] uppercase tracking-wider text-muted">
                      {kpi.label}
                    </p>
                    <p className="mt-1 font-display text-[15px] font-semibold tracking-tight text-ink sm:text-[17px]">
                      {kpi.value}
                    </p>
                    <p
                      className={cn(
                        "mt-0.5 text-[9px] font-medium",
                        kpi.positive ? "text-success" : "text-red-600",
                      )}
                    >
                      {kpi.delta}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-3 rounded-xl border border-line bg-white p-3">
                <div className="flex items-center justify-between">
                  <p className="text-[10px] font-medium text-ink">Monthly revenue</p>
                  <div className="flex items-center gap-3 text-[8px] text-muted">
                    <span className="flex items-center gap-1">
                      <span className="h-1.5 w-1.5 rounded-[2px] bg-accent" />
                      This year
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="h-1.5 w-1.5 rounded-[2px] bg-[#DEDEF7]" />
                      Target
                    </span>
                  </div>
                </div>
                <svg viewBox="0 0 320 132" className="mt-2 h-auto w-full" aria-hidden="true">
                  {[20, 50, 80, 110].map((y) => (
                    <line key={y} x1="0" x2="320" y1={y} y2={y} stroke="#ECECE7" strokeWidth="1" />
                  ))}
                  {bars.map((height, index) => {
                    const x = 14 + index * 25;
                    const y = 110 - height;
                    const highlight = index >= 9;
                    return (
                      <g key={index}>
                        <rect
                          x={x}
                          y={y}
                          width="13"
                          height={height}
                          rx="3"
                          fill={highlight ? "#4338CA" : "#DEDEF7"}
                        />
                        <text
                          x={x + 6.5}
                          y="126"
                          textAnchor="middle"
                          fontSize="7"
                          fill="#8A8F9C"
                          fontFamily="var(--font-mono), monospace"
                        >
                          {months[index]}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              <div className="mt-3 overflow-hidden rounded-xl border border-line bg-white">
                <div className="flex items-center justify-between border-b border-line px-3 py-2">
                  <p className="text-[10px] font-medium text-ink">Recent invoices</p>
                  <p className="font-mono text-[8px] uppercase tracking-wider text-muted">
                    View all
                  </p>
                </div>
                <div className="divide-y divide-line">
                  {invoices.map((invoice) => (
                    <div
                      key={invoice.customer}
                      className="flex items-center justify-between gap-2 px-3 py-1.5 text-[9px]"
                    >
                      <span className="truncate font-medium text-ink">{invoice.customer}</span>
                      <span className="ml-auto font-mono text-[9px] text-ink-soft">
                        {invoice.amount}
                      </span>
                      <span
                        className={cn(
                          "w-[52px] shrink-0 rounded-full px-1.5 py-0.5 text-center text-[8px] font-medium",
                          invoice.tone === "success" && "bg-success/10 text-success",
                          invoice.tone === "neutral" && "bg-paper text-muted",
                          invoice.tone === "danger" && "bg-red-50 text-red-600",
                        )}
                      >
                        {invoice.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </BrowserFrame>
      </div>

      <div
        aria-hidden="true"
        className="absolute -right-2 -top-5 hidden animate-float items-center gap-2 rounded-xl border border-line bg-white/95 px-3 py-2 shadow-chip backdrop-blur sm:flex lg:-right-4"
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-success/10 text-success">
          <Check className="h-3.5 w-3.5" />
        </span>
        <div>
          <p className="text-[11px] font-medium leading-none text-ink">Build passed</p>
          <p className="mt-1 font-mono text-[9px] text-muted">38s · production</p>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="absolute -bottom-5 left-3 hidden animate-float items-center gap-2 rounded-xl border border-line bg-white/95 px-3 py-2 shadow-chip backdrop-blur [animation-delay:1.4s] sm:flex lg:-left-4"
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-accent-soft font-mono text-[9px] font-semibold text-accent">
          TS
        </span>
        <div>
          <p className="text-[11px] font-medium leading-none text-ink">TypeScript · strict</p>
          <p className="mt-1 font-mono text-[9px] text-muted">0 type errors</p>
        </div>
      </div>
    </div>
  );
}
