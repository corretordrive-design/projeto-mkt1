
import React from 'react';
import { MEMBERS, MEMBER_STATUS_DATA } from '../services/mockData';

const TeamView: React.FC = () => {
  return (
    <div className="p-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h2 className="text-2xl font-bold">Marketing Team</h2>
        <p className="text-sm text-slate-500">Manage your team members and monitor their current bandwidth.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {MEMBERS.map((member) => {
          const stats = MEMBER_STATUS_DATA.find(s => s.name === member.name);
          const workloadPercentage = stats ? (stats.doing / 20) * 100 : 0;
          
          return (
            <div key={member.id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all group">
              <div className="h-20 bg-gradient-to-r from-primary/20 to-primary/5"></div>
              <div className="px-6 pb-6 -mt-10">
                <div className="relative mb-4">
                  <img 
                    className="w-20 h-20 rounded-2xl object-cover border-4 border-white dark:border-slate-900 shadow-lg" 
                    src={member.avatar} 
                    alt={member.name} 
                  />
                  <div className="absolute bottom-1 right-1 w-4 h-4 bg-emerald-500 border-2 border-white dark:border-slate-900 rounded-full"></div>
                </div>
                
                <h3 className="font-bold text-lg">{member.name}</h3>
                <p className="text-sm text-slate-500 mb-4">{member.role}</p>
                
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="font-semibold text-slate-400 uppercase tracking-wider">Current Workload</span>
                      <span className="font-bold text-primary">{stats?.doing} Tasks</span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-primary transition-all duration-1000" 
                        style={{ width: `${Math.min(workloadPercentage, 100)}%` }}
                      ></div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="bg-slate-50 dark:bg-slate-800/50 p-2 rounded-lg text-center">
                      <p className="text-[10px] font-bold text-slate-400 uppercase">Done</p>
                      <p className="font-bold text-slate-700 dark:text-slate-200">{stats?.done}</p>
                    </div>
                    <div className="bg-slate-50 dark:bg-slate-800/50 p-2 rounded-lg text-center">
                      <p className="text-[10px] font-bold text-slate-400 uppercase">To Do</p>
                      <p className="font-bold text-slate-700 dark:text-slate-200">{stats?.todo}</p>
                    </div>
                  </div>

                  <button className="w-full py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                    View Profile
                  </button>
                </div>
              </div>
            </div>
          );
        })}
        
        <button className="border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl flex flex-col items-center justify-center p-8 text-slate-400 hover:border-primary/50 hover:text-primary transition-all group min-h-[300px]">
          <span className="material-icons-round text-4xl mb-2 group-hover:scale-110 transition-transform">person_add</span>
          <span className="font-bold">Invite Member</span>
        </button>
      </div>
    </div>
  );
};

export default TeamView;
