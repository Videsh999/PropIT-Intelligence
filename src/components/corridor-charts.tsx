"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useTheme } from "@/components/theme-provider";

export interface CorridorChartRow {
  name: string;
  signals: number;
  breaking: number;
  high: number;
  medium: number;
  highImpact: number;
  mediumImpact: number;
}

export function CorridorCharts({ data }: { data: CorridorChartRow[] }) {
  const { theme } = useTheme();
  const axis = theme === "dark" ? "#939aa8" : "#6b7180";
  const grid = theme === "dark" ? "#2a313c" : "#e2ddd2";
  const tooltipBg = theme === "dark" ? "#14181f" : "#ffffff";
  const tooltipInk = theme === "dark" ? "#f4f1ea" : "#12141a";

  return (
    <div className="grid gap-4 xl:grid-cols-2">
      <article className="rounded-2xl border border-line bg-elevated p-4 shadow-[var(--shadow)]">
        <h3 className="font-serif text-xl tracking-tight">Signal density</h3>
        <p className="mt-1 text-sm text-muted">
          Clustered topics currently mapped to each growth corridor.
        </p>
        <div className="mt-4 h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 24 }}>
              <CartesianGrid stroke={grid} vertical={false} />
              <XAxis
                dataKey="name"
                tick={{ fill: axis, fontSize: 11 }}
                interval={0}
                angle={-18}
                textAnchor="end"
                height={60}
              />
              <YAxis allowDecimals={false} tick={{ fill: axis, fontSize: 11 }} />
              <Tooltip
                contentStyle={{
                  background: tooltipBg,
                  border: `1px solid ${grid}`,
                  color: tooltipInk,
                  borderRadius: 12,
                }}
              />
              <Bar dataKey="signals" name="Signals" fill="#0f3f42" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </article>

      <article className="rounded-2xl border border-line bg-elevated p-4 shadow-[var(--shadow)]">
        <h3 className="font-serif text-xl tracking-tight">Trend levels</h3>
        <p className="mt-1 text-sm text-muted">
          Breaking, high, and medium trend mix by corridor.
        </p>
        <div className="mt-4 h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 24 }}>
              <CartesianGrid stroke={grid} vertical={false} />
              <XAxis
                dataKey="name"
                tick={{ fill: axis, fontSize: 11 }}
                interval={0}
                angle={-18}
                textAnchor="end"
                height={60}
              />
              <YAxis allowDecimals={false} tick={{ fill: axis, fontSize: 11 }} />
              <Tooltip
                contentStyle={{
                  background: tooltipBg,
                  border: `1px solid ${grid}`,
                  color: tooltipInk,
                  borderRadius: 12,
                }}
              />
              <Legend />
              <Bar dataKey="breaking" name="Breaking" stackId="trend" fill="#9f1d1d" />
              <Bar dataKey="high" name="High" stackId="trend" fill="#9a4b08" />
              <Bar
                dataKey="medium"
                name="Medium"
                stackId="trend"
                fill="#1d4e89"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </article>

      <article className="rounded-2xl border border-line bg-elevated p-4 shadow-[var(--shadow)] xl:col-span-2">
        <h3 className="font-serif text-xl tracking-tight">Real estate impact</h3>
        <p className="mt-1 text-sm text-muted">
          High and medium impact developments across Hyderabad corridors.
        </p>
        <div className="mt-4 h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 24 }}>
              <CartesianGrid stroke={grid} vertical={false} />
              <XAxis
                dataKey="name"
                tick={{ fill: axis, fontSize: 11 }}
                interval={0}
                angle={-18}
                textAnchor="end"
                height={60}
              />
              <YAxis allowDecimals={false} tick={{ fill: axis, fontSize: 11 }} />
              <Tooltip
                contentStyle={{
                  background: tooltipBg,
                  border: `1px solid ${grid}`,
                  color: tooltipInk,
                  borderRadius: 12,
                }}
              />
              <Legend />
              <Bar dataKey="highImpact" name="High impact" fill="#9a4b08" radius={[6, 6, 0, 0]} />
              <Bar
                dataKey="mediumImpact"
                name="Medium impact"
                fill="#1d4e89"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </article>
    </div>
  );
}
