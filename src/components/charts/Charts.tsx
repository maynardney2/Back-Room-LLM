"use client";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const ORANGE = "#F97316";
const ORANGE_DARK = "#EA580C";

export function CompletionsArea({ data }: { data: { month: string; completions: number }[] }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <AreaChart data={data} margin={{ left: -20, right: 8, top: 10 }}>
        <defs>
          <linearGradient id="grad-orange" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor={ORANGE} stopOpacity={0.45} />
            <stop offset="100%" stopColor={ORANGE} stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid stroke="rgba(148,163,184,.2)" vertical={false} />
        <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fontSize: 12 }} />
        <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 12 }} />
        <Tooltip
          contentStyle={{ borderRadius: 12, border: "1px solid rgba(148,163,184,.3)" }}
          cursor={{ stroke: ORANGE, strokeOpacity: 0.2 }}
        />
        <Area
          type="monotone"
          dataKey="completions"
          stroke={ORANGE_DARK}
          strokeWidth={2.5}
          fill="url(#grad-orange)"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function DepartmentBars({
  data,
}: {
  data: { dept: string; completion: number; overdue: number }[];
}) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data} margin={{ left: -10, right: 8, top: 10 }}>
        <CartesianGrid stroke="rgba(148,163,184,.2)" vertical={false} />
        <XAxis dataKey="dept" tickLine={false} axisLine={false} tick={{ fontSize: 11 }} interval={0} angle={-12} textAnchor="end" height={50} />
        <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 12 }} />
        <Tooltip contentStyle={{ borderRadius: 12 }} />
        <Legend wrapperStyle={{ fontSize: 12 }} />
        <Bar dataKey="completion" name="% complete" fill={ORANGE} radius={[6, 6, 0, 0]} />
        <Bar dataKey="overdue" name="overdue" fill="#94A3B8" radius={[6, 6, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function CompliancePie({ rate }: { rate: number }) {
  const data = [
    { name: "Compliant", value: rate },
    { name: "Gap", value: 100 - rate },
  ];
  return (
    <ResponsiveContainer width="100%" height={220}>
      <PieChart>
        <Pie
          data={data}
          dataKey="value"
          innerRadius={60}
          outerRadius={88}
          startAngle={90}
          endAngle={-270}
          stroke="none"
        >
          <Cell fill={ORANGE} />
          <Cell fill="rgba(148,163,184,.25)" />
        </Pie>
        <Tooltip contentStyle={{ borderRadius: 12 }} />
      </PieChart>
    </ResponsiveContainer>
  );
}

export function QuizScoreLine({
  data,
}: {
  data: { course: string; avg: number; passRate: number }[];
}) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <LineChart data={data} margin={{ left: -10, right: 10, top: 10 }}>
        <CartesianGrid stroke="rgba(148,163,184,.2)" vertical={false} />
        <XAxis dataKey="course" tickLine={false} axisLine={false} tick={{ fontSize: 11 }} interval={0} angle={-10} textAnchor="end" height={50} />
        <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 12 }} domain={[60, 100]} />
        <Tooltip contentStyle={{ borderRadius: 12 }} />
        <Legend wrapperStyle={{ fontSize: 12 }} />
        <Line type="monotone" dataKey="avg" stroke={ORANGE} strokeWidth={2.5} name="Avg score" />
        <Line type="monotone" dataKey="passRate" stroke="#0EA5E9" strokeWidth={2.5} name="Pass rate" />
      </LineChart>
    </ResponsiveContainer>
  );
}
