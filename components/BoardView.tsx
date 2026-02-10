
import React from 'react';
import { Task, Column, TaskStatus, Member } from '../types';
import { MEMBERS } from '../services/mockData';

interface BoardViewProps {
  tasks: Task[];
  onTaskClick: (task: Task) => void;
}

const BoardView: React.FC<BoardViewProps> = ({ tasks, onTaskClick }) => {
  const columns: Column[] = [
    { id: 'todo', title: 'To Do', tasks: tasks.filter(t => t.status === 'todo') },
    { id: 'in-progress', title: 'In Progress', tasks: tasks.filter(t => t.status === 'in-progress' || t.status === 'late') },
    { id: 'in-review', title: 'In Review', tasks: tasks.filter(t => t.status === 'in-review') },
    { id: 'done', title: 'Done', tasks: tasks.filter(t => t.status === 'done') },
  ];

  const getStatusColor = (status: TaskStatus) => {
    switch (status) {
      case 'todo': return 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400';
      case 'in-progress': return 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400';
      case 'in-review': return 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400';
      case 'late': return 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400';
      case 'done': return 'bg-slate-100 text-slate-500 dark:bg-slate-800';
      default: return 'bg-slate-100 text-slate-500';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category.toLowerCase()) {
      case 'social media': return 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400';
      case 'content': return 'bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400';
      case 'email': return 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400';
      case 'seo': return 'bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400';
      default: return 'bg-slate-100 text-slate-600';
    }
  };

  const renderCard = (task: Task) => (
    <div 
      key={task.id}
      onClick={() => onTaskClick(task)}
      className={`bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all cursor-pointer group ${task.status === 'late' ? 'border-l-4 border-l-red-500' : ''} ${task.status === 'done' ? 'opacity-70' : ''}`}
    >
      <div className="flex justify-between items-start mb-2">
        <div className="flex flex-wrap gap-2">
          <span className={`${getCategoryColor(task.category)} text-[10px] font-bold px-2 py-0.5 rounded uppercase`}>
            {task.category}
          </span>
          {task.status === 'late' && (
             <span className="bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-400 text-[10px] font-bold px-2 py-0.5 rounded flex items-center gap-1">
               <span className="material-icons-round text-[12px]">warning</span> LATE
             </span>
          )}
          {task.isUrgent && (
             <span className="bg-amber-100 dark:bg-amber-900/40 text-amber-600 dark:text-amber-400 text-[10px] font-bold px-2 py-0.5 rounded uppercase">Urgent</span>
          )}
        </div>
        {task.status === 'done' ? (
           <span className="material-icons-round text-emerald-500 text-lg">check_circle</span>
        ) : (
          <span className="material-icons-round text-slate-300 group-hover:text-slate-500 transition-colors text-lg">drag_indicator</span>
        )}
      </div>
      
      <h3 className={`font-semibold text-sm mb-3 ${task.status === 'done' ? 'line-through text-slate-400' : ''}`}>
        {task.title}
      </h3>

      {task.justification && (
        <div className="p-2 bg-slate-50 dark:bg-slate-800/50 rounded-lg mb-3 flex items-start gap-2 border border-slate-100 dark:border-slate-700/30">
          <span className="material-icons-round text-slate-400 text-sm mt-0.5">info</span>
          <p className="text-[11px] text-slate-500 italic leading-snug truncate-2-lines">
            Justification: {task.justification}
          </p>
        </div>
      )}

      <div className="flex items-center justify-between mt-4">
        <div className={`flex items-center text-[11px] space-x-2 ${task.status === 'late' ? 'text-red-500 font-bold' : 'text-slate-500'}`}>
          <span className="material-icons-round text-sm">calendar_today</span>
          <span>{task.dueDate.split('-').slice(1).join('/')}</span>
        </div>
        
        <div className="flex -space-x-2">
          {task.assignees.map(id => {
            const member = MEMBERS.find(m => m.id === id);
            return member ? (
              <img 
                key={id}
                className="w-6 h-6 rounded-full border border-white dark:border-slate-900" 
                src={member.avatar} 
                alt={member.name}
                title={member.name}
              />
            ) : null;
          })}
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col h-full">
      <div className="px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div>
            <h2 className="text-lg font-bold">Q4 Marketing Campaign</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">Marketing & Content Team Board</p>
          </div>
          <div className="flex -space-x-2 ml-4">
            {MEMBERS.slice(0, 3).map(m => (
              <div key={m.id} className="w-7 h-7 rounded-full border-2 border-background-light dark:border-background-dark overflow-hidden">
                <img className="w-full h-full object-cover" src={m.avatar} alt={m.name} />
              </div>
            ))}
            <div className="w-7 h-7 rounded-full border-2 border-background-light dark:border-background-dark bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-[10px] font-bold">
              +4
            </div>
          </div>
        </div>
        <div className="flex items-center space-x-2 text-sm">
          <span className="text-slate-500">Filter:</span>
          <button className="bg-white dark:bg-slate-800 px-3 py-1 rounded border border-slate-200 dark:border-slate-700 text-xs font-medium">All Tags</button>
          <button className="bg-white dark:bg-slate-800 px-3 py-1 rounded border border-slate-200 dark:border-slate-700 text-xs font-medium">Assignee</button>
        </div>
      </div>

      <div className="flex-1 overflow-x-auto p-6 custom-scrollbar">
        <div className="flex space-x-6 h-full items-start min-w-max">
          {columns.map(col => (
            <div key={col.id} className="w-80 flex flex-col h-full bg-slate-50/50 dark:bg-slate-900/30 rounded-xl p-2">
              <div className="flex items-center justify-between mb-4 px-2 pt-2">
                <div className="flex items-center space-x-2">
                  <span className="font-bold uppercase text-xs tracking-wider text-slate-500">{col.title}</span>
                  <span className="bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 px-2 py-0.5 rounded-full text-[10px] font-bold">
                    {col.tasks.length}
                  </span>
                </div>
                <button className="text-slate-400 hover:text-slate-600 transition-colors">
                  <span className="material-icons-round text-lg">more_horiz</span>
                </button>
              </div>
              <div className="space-y-3 overflow-y-auto custom-scrollbar flex-1 pb-4 px-1">
                {col.tasks.map(renderCard)}
                {col.tasks.length === 0 && (
                  <div className="h-32 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-xl flex items-center justify-center text-slate-300">
                    <span className="material-icons-round text-2xl">add</span>
                  </div>
                )}
              </div>
            </div>
          ))}
          <div className="w-80 flex flex-col items-center justify-center border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-xl h-[400px] group cursor-pointer hover:border-primary/50 transition-colors bg-slate-50/30 dark:bg-slate-900/10">
            <span className="material-icons-round text-slate-300 group-hover:text-primary transition-colors text-3xl mb-2">add_circle_outline</span>
            <span className="text-slate-400 font-medium group-hover:text-primary transition-colors">Add Column</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BoardView;
