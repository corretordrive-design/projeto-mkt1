
import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  BarChart, Bar, Legend, Cell, PieChart, Pie
} from 'recharts';
import { PERFORMANCE_DATA, CATEGORY_DISTRIBUTION, MEMBER_STATUS_DATA, MEMBERS } from '../services/mockData';

const COLORS = ['#137fec', '#60a5fa', '#93c5fd', '#dbeafe'];

const AnalyticsView: React.FC = () => {
  const [aiReport, setAiReport] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const generateAiReport = async () => {
    setIsGenerating(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `Analyze this marketing team performance data and provide a concise (3-4 sentences) executive summary of strengths and areas for improvement.
      Data Summary: 
      - Weekly performance: ${JSON.stringify(PERFORMANCE_DATA)}
      - Categories: ${JSON.stringify(CATEGORY_DISTRIBUTION)}
      - Member workload: ${JSON.stringify(MEMBER_STATUS_DATA)}`;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
      });

      setAiReport(response.text || "Report generated successfully.");
    } catch (error) {
      console.error("AI Error:", error);
      setAiReport("Failed to generate report. Please try again later.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center text-xs text-slate-500 mb-1">
            <span>Project Q3 Campaign</span>
            <span className="material-icons-round text-xs mx-1">chevron_right</span>
            <span className="text-primary font-medium">Performance Reports</span>
          </div>
          <h2 className="text-2xl font-bold">Performance Analytics</h2>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button 
            onClick={generateAiReport}
            disabled={isGenerating}
            className="flex items-center space-x-2 bg-slate-900 text-white dark:bg-white dark:text-slate-900 px-5 py-2 rounded-lg text-sm font-semibold hover:opacity-90 transition-all shadow-lg disabled:opacity-50"
          >
            <span className={`material-icons-round text-lg ${isGenerating ? 'animate-spin' : ''}`}>
              {isGenerating ? 'refresh' : 'auto_awesome'}
            </span>
            <span>{isGenerating ? 'Analyzing Data...' : 'Generate AI Summary'}</span>
          </button>
        </div>
      </div>

      {/* AI Executive Summary Card */}
      {(aiReport || isGenerating) && (
        <div className="bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20 p-6 rounded-2xl shadow-sm animate-in zoom-in duration-300">
          <div className="flex items-center gap-2 mb-3">
            <span className="material-icons-round text-primary">psychology</span>
            <h4 className="font-bold text-primary uppercase text-xs tracking-widest">AI Executive Insights</h4>
          </div>
          {isGenerating ? (
            <div className="space-y-2">
              <div className="h-3 bg-primary/10 rounded animate-pulse w-full"></div>
              <div className="h-3 bg-primary/10 rounded animate-pulse w-5/6"></div>
              <div className="h-3 bg-primary/10 rounded animate-pulse w-4/6"></div>
            </div>
          ) : (
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed italic text-sm">
              "{aiReport}"
            </p>
          )}
        </div>
      )}

      {/* KPI Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Tasks', value: '1,284', trend: 'up', trendVal: '+12%', icon: 'task' },
          { label: 'Completion Rate', value: '92.4%', trend: 'up', trendVal: '88%', icon: 'check_circle' },
          { label: 'Overdue Tasks', value: '18', trend: 'down', trendVal: '-3%', icon: 'schedule' },
          { label: 'Avg. Velocity', value: '4.2 d', trend: 'neutral', trendVal: 'Avg', icon: 'speed' },
        ].map((kpi, i) => (
          <div key={i} className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                <span className="material-icons-round">{kpi.icon}</span>
              </div>
              <span className={`text-[10px] font-bold px-2 py-1 rounded ${
                kpi.trend === 'up' ? 'text-green-500 bg-green-50 dark:bg-green-500/10' : 
                kpi.trend === 'down' ? 'text-red-500 bg-red-50 dark:bg-red-500/10' : 
                'text-slate-500 bg-slate-100 dark:bg-slate-800'
              }`}>
                {kpi.trendVal}
              </span>
            </div>
            <h3 className="text-slate-500 text-xs font-bold uppercase tracking-tighter">{kpi.label}</h3>
            <p className="text-2xl font-extrabold mt-1">{kpi.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h4 className="font-bold text-lg">Task Status by Member</h4>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MEMBER_STATUS_DATA} layout="vertical" margin={{ left: 20 }}>
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" width={100} tick={{ fontSize: 11, fontWeight: 600 }} axisLine={false} tickLine={false} />
                <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }} />
                <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px', fontSize: '11px' }} />
                <Bar dataKey="done" stackId="a" fill="#137fec" radius={[0, 0, 0, 0]} />
                <Bar dataKey="doing" stackId="a" fill="#60a5fa" radius={[0, 0, 0, 0]} />
                <Bar dataKey="todo" stackId="a" fill="#cbd5e1" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h4 className="font-bold text-lg">Campaign Category</h4>
          </div>
          <div className="h-64 flex flex-col md:flex-row items-center gap-4">
            <div className="w-full md:w-1/2 h-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={CATEGORY_DISTRIBUTION}
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={8}
                    dataKey="value"
                    stroke="none"
                  >
                    {CATEGORY_DISTRIBUTION.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ borderRadius: '12px', border: 'none' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="w-full md:w-1/2 space-y-3">
              {CATEGORY_DISTRIBUTION.map((entry, index) => (
                <div key={entry.name} className="flex items-center justify-between text-xs">
                  <div className="flex items-center space-x-3">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }}></div>
                    <span className="font-semibold text-slate-600 dark:text-slate-400">{entry.name}</span>
                  </div>
                  <span className="font-bold">{entry.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsView;
