import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { logout } from '../services/auth';
import TaskCard from '../components/TaskCard';
import TaskForm from '../components/TaskForm';
import Filters from '../components/Filters';
import Modal from '../components/Modal';
import ActivityLogList from '../components/ActivityLogList';
import { LogOut, Plus, Activity } from 'lucide-react';

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [filters, setFilters] = useState({ status: 'All', priority: 'All' });
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState(null);
  const [showLogs, setShowLogs] = useState(false);
  const navigate = useNavigate();

  const fetchTasks = async () => {
    try {
      const query = new URLSearchParams();
      if (filters.status !== 'All') query.append('status', filters.status);
      if (filters.priority !== 'All') query.append('priority', filters.priority);
      
      const res = await api.get(`/tasks?${query.toString()}`);
      setTasks(res.data);
    } catch (error) {
      console.error("Failed to fetch tasks", error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [filters, showLogs]); // Re-fetch logs if toggled, or just let the component handle it. Tasks might need update too if logs affect them (not really).

  const handleCreate = async (taskData) => {
    try {
      await api.post('/tasks', taskData);
      setIsFormOpen(false);
      fetchTasks();
    } catch (error) {
      console.error("Failed to create task", error);
    }
  };

  const handleUpdate = async (taskData) => {
    try {
      await api.put(`/tasks/${editingTask._id}`, taskData);
      setIsFormOpen(false);
      setEditingTask(null);
      fetchTasks();
    } catch (error) {
      console.error("Failed to update task", error);
    }
  };

  const handleDelete = async () => {
    if (!taskToDelete) return;
    try {
      await api.delete(`/tasks/${taskToDelete}`);
      setIsDeleteModalOpen(false);
      setTaskToDelete(null);
      fetchTasks();
    } catch (error) {
      console.error("Failed to delete task", error);
    }
  };

  const openEditModal = (task) => {
    setEditingTask(task);
    setIsFormOpen(true);
  };

  const openDeleteModal = (taskId) => {
    setTaskToDelete(taskId);
    setIsDeleteModalOpen(true);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm mb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-800">Task Manager</h1>
          <div className="flex gap-4">
             <button
              onClick={() => setShowLogs(!showLogs)}
              className="flex items-center gap-2 text-gray-600 hover:text-indigo-600"
            >
              <Activity size={20} />
              <span className="hidden sm:inline">Activity Logs</span>
            </button>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-gray-600 hover:text-red-600"
            >
              <LogOut size={20} />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row gap-6">
        <main className={`flex-1 transition-all`}>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-gray-700">My Tasks</h2>
            <button
              onClick={() => { setEditingTask(null); setIsFormOpen(true); }}
              className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 flex items-center gap-2"
            >
              <Plus size={20} />
              New Task
            </button>
          </div>

          <Filters filters={filters} setFilters={setFilters} />

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {tasks.map(task => (
              <TaskCard
                key={task._id}
                task={task}
                onEdit={openEditModal}
                onDelete={openDeleteModal}
              />
            ))}
          </div>
        </main>

        {showLogs && (
           <aside className="w-full md:w-1/3 md:min-w-[320px]">
             <ActivityLogList />
           </aside>
        )}
      </div>

      {/* Create/Edit Modal */}
      <Modal
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        title={editingTask ? 'Edit Task' : 'Create New Task'}
      >
        <TaskForm
          task={editingTask}
          onSubmit={editingTask ? handleUpdate : handleCreate}
          onCancel={() => setIsFormOpen(false)}
        />
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        title="Confirm Delete"
      >
        <div className="text-gray-600 mb-6">
          Are you sure you want to delete this task? This action cannot be undone.
        </div>
        <div className="flex justify-end gap-3">
          <button
            onClick={() => setIsDeleteModalOpen(false)}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            onClick={handleDelete}
            className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700"
          >
            Delete
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default Tasks;
