
import React, { useState } from 'react';
import Layout, { ViewType } from './components/Layout';
import BoardView from './components/BoardView';
import AnalyticsView from './components/AnalyticsView';
import TeamView from './components/TeamView';
import TaskModal from './components/TaskModal';
import { Task } from './types';
import { INITIAL_TASKS } from './services/mockData';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<ViewType>('board');
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleTaskClick = (task: Task) => {
    setSelectedTask(task);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedTask(null), 300); // Wait for animation
  };

  const renderContent = () => {
    switch (activeView) {
      case 'board': return <BoardView tasks={tasks} onTaskClick={handleTaskClick} />;
      case 'reports': return <AnalyticsView />;
      case 'team': return <TeamView />;
      default: return <BoardView tasks={tasks} onTaskClick={handleTaskClick} />;
    }
  };

  return (
    <>
      <Layout 
        activeView={activeView} 
        onViewChange={setActiveView} 
        title={activeView === 'board' ? 'Q4 Marketing Campaign' : activeView === 'team' ? 'Team Workload' : 'Performance Analytics'}
      >
        {renderContent()}
      </Layout>

      {selectedTask && (
        <TaskModal 
          task={selectedTask} 
          isOpen={isModalOpen} 
          onClose={closeModal} 
        />
      )}
    </>
  );
};

export default App;
