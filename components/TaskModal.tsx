
import React, { useState } from 'react';
import { Task, TaskStatus, Member } from '../types';
import { MEMBERS } from '../services/mockData';
import { GoogleGenAI } from "@google/genai";

interface TaskModalProps {
  task: Task;
  isOpen: boolean;
  onClose: () => void;
}

const TaskModal: React.FC<TaskModalProps> = ({ task, isOpen, onClose }) => {
  const [justification, setJustification] = useState(task.justification || '');
  const [isAiGenerating, setIsAiGenerating] = useState(false);

  if (!isOpen) return null;

  const generateAiJustification = async () => {
    setIsAiGenerating(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `Write a professional 2-sentence justification for why a marketing task named "${task.title}" might be late. 
      Category: ${task.category}. 
      Description: ${task.description}. 
      Make it sound professional but realistic (e.g., feedback loops, external delays, resource constraints).`;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
      });

      setJustification(response.text?.trim() || "No justification generated.");
    } catch (error) {
      console.error("AI Error:", error);
      alert("Failed to reach AI Assistant.");
    } finally {
      setIsAiGenerating(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in duration-300">
      <div className="bg-white dark:bg-slate-900 w-full max-w-5xl max-h-[90vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in duration-300">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <span className="material-icons-round text-primary">assignment</span>
            <h1 className="text-xl font-bold tracking-tight text-slate-800 dark:text-white">{task.title}</h1>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
          >
            <span className="material-icons-round text-slate-400">close</span>
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
            {/* Main Content (Left) */}
            <div className="lg:col-span-8 p-6 md:p-8 space-y-8">
              {/* Status Section */}
              <section className="space-y-4">
                <label className="text-sm font-semibold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <span className="material-icons-round text-sm">flag</span> Task Status
                </label>
                <div className="flex flex-col gap-4">
                  <div className="flex flex-wrap gap-2">
                    {['todo', 'in-progress', 'in-review', 'done', 'late'].map((s) => (
                      <button 
                        key={s}
                        className={`px-4 py-2 rounded-lg text-xs font-bold uppercase transition-all ${
                          task.status === s 
                          ? 'bg-primary text-white shadow-md' 
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-500 hover:bg-slate-200'
                        }`}
                      >
                        {s.replace('-', ' ')}
                      </button>
                    ))}
                  </div>

                  {task.status === 'late' && (
                    <div className="bg-red-50/50 dark:bg-red-900/10 border border-red-200 dark:border-red-900/50 p-5 rounded-xl space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="material-icons-round text-red-500 text-lg">error_outline</span>
                          <label className="text-sm font-bold text-red-700 dark:text-red-400 uppercase tracking-tight">Delay Justification</label>
                        </div>
                        <button 
                          onClick={generateAiJustification}
                          disabled={isAiGenerating}
                          className="flex items-center gap-1.5 text-[10px] font-bold px-3 py-1.5 bg-slate-900 text-white rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50"
                        >
                          <span className={`material-icons-round text-sm ${isAiGenerating ? 'animate-spin' : ''}`}>
                            {isAiGenerating ? 'autorenew' : 'auto_awesome'}
                          </span>
                          {isAiGenerating ? 'Consulting Gemini...' : 'AI Help'}
                        </button>
                      </div>
                      <textarea 
                        className="w-full bg-white dark:bg-slate-800 border border-red-100 dark:border-red-900/30 rounded-lg p-3 text-sm focus:ring-2 focus:ring-primary focus:border-transparent outline-none min-h-[100px] transition-all"
                        value={justification}
                        onChange={(e) => setJustification(e.target.value)}
                        placeholder="Why is this task delayed? AI can help you draft a professional explanation..."
                      />
                    </div>
                  )}
                </div>
              </section>

              {/* Description */}
              <section className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-semibold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                    <span className="material-icons-round text-sm">subject</span> Description
                  </label>
                </div>
                <div className="p-4 bg-slate-50 dark:bg-slate-800/30 rounded-xl border border-slate-100 dark:border-slate-800">
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{task.description}</p>
                </div>
              </section>

              {/* Attachments */}
              <section className="space-y-4">
                <label className="text-sm font-semibold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <span className="material-icons-round text-sm">attach_file</span> Attachments ({task.attachments.length})
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {task.attachments.map(att => (
                    <div key={att.id} className="group flex items-center gap-3 p-3 border border-slate-100 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900/50 hover:border-primary/50 transition-colors cursor-pointer shadow-sm">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${att.type === 'image' ? 'bg-blue-100 text-blue-600' : 'bg-orange-100 text-orange-600'}`}>
                        <span className="material-icons-round">{att.type === 'image' ? 'image' : 'description'}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold truncate">{att.name}</p>
                        <p className="text-[10px] text-slate-500 uppercase">{att.size} • {att.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Sidebar (Right) */}
            <div className="lg:col-span-4 bg-slate-50/50 dark:bg-slate-800/20 border-l border-slate-100 dark:border-slate-800 p-8 space-y-8">
              <div className="space-y-4">
                <label className="text-[11px] font-bold uppercase tracking-widest text-slate-400">Timeline</label>
                <div className="space-y-3">
                  <div className="p-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                    <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Due Date</p>
                    <div className="flex items-center gap-2 text-sm font-bold">
                      <span className="material-icons-round text-primary text-lg">event</span>
                      {new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-[11px] font-bold uppercase tracking-widest text-slate-400 block">Assignees</label>
                <div className="flex flex-wrap gap-2">
                  {task.assignees.map(id => {
                    const m = MEMBERS.find(member => member.id === id);
                    return m ? (
                      <div key={id} className="flex items-center gap-2 bg-white dark:bg-slate-800 p-1.5 pr-3 rounded-full border border-slate-200 dark:border-slate-700 shadow-sm">
                        <img className="w-6 h-6 rounded-full object-cover" src={m.avatar} alt={m.name} />
                        <span className="text-[11px] font-bold">{m.name.split(' ')[0]}</span>
                      </div>
                    ) : null;
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end gap-3 bg-white dark:bg-slate-900">
          <button onClick={onClose} className="px-5 py-2 text-sm font-bold text-slate-600">Cancel</button>
          <button onClick={onClose} className="px-6 py-2 bg-primary text-white text-sm font-bold rounded-xl shadow-lg shadow-primary/20">
            Save Task
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskModal;
