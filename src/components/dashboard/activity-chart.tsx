"use client";

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Activity } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

interface ActivityChartProps {
  data: {
    date: string;
    activity: number;
  }[];
}

export function ActivityChart({ data }: ActivityChartProps) {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  const hasData = data.some(d => d.activity > 0);
  const isDark = mounted && resolvedTheme === "dark";

  return (
    <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col h-full min-h-[350px] transition-all hover:shadow-md">
      <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200 mb-6">Weekly Activity</h3>
      
      {!hasData ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center p-6">
          <div className="w-12 h-12 rounded-full bg-slate-50 dark:bg-slate-800 flex items-center justify-center mb-3">
            <Activity className="w-6 h-6 text-slate-300 dark:text-slate-600" />
          </div>
          <p className="text-sm font-medium text-slate-900 dark:text-slate-100">No activity yet</p>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Create or edit notes to see activity.</p>
        </div>
      ) : (
        <div className="flex-1 w-full h-full min-h-[250px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid 
                strokeDasharray="3 3" 
                vertical={false} 
                stroke={isDark ? "#1e293b" : "#f1f5f9"} 
              />
              <XAxis 
                dataKey="date" 
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: isDark ? "#94a3b8" : "#64748b" }}
                dy={10}
              />
              <YAxis 
                allowDecimals={false}
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: isDark ? "#94a3b8" : "#64748b" }}
              />
              <Tooltip
                cursor={{ fill: isDark ? "#1e293b" : "#f8fafc" }}
                contentStyle={{ 
                  borderRadius: '12px', 
                  border: isDark ? '1px solid #1e293b' : '1px solid #e2e8f0',
                  backgroundColor: isDark ? '#0f172a' : '#ffffff',
                  boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
                  color: isDark ? '#f1f5f9' : '#0f172a'
                }}
                itemStyle={{ color: isDark ? '#f1f5f9' : '#0f172a' }}
              />
              <Bar 
                dataKey="activity" 
                fill={isDark ? "#6366f1" : "#4f46e5"} 
                radius={[6, 6, 0, 0]} 
                maxBarSize={40}
                animationDuration={1500}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
