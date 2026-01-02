import React from 'react';
import PropTypes from 'prop-types';
import { format } from 'date-fns';
import { Pencil, Trash2 } from 'lucide-react';

const TaskCard = ({ task, onEdit, onDelete }) => {
  const statusColors = {
    'Pending': 'bg-yellow-100 text-yellow-800',
    'In Progress': 'bg-blue-100 text-blue-800',
    'Completed': 'bg-green-100 text-green-800',
  };

  const priorityColors = {
    'Low': 'bg-gray-100 text-gray-800',
    'Medium': 'bg-orange-100 text-orange-800',
    'High': 'bg-red-100 text-red-800',
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-lg font-semibold text-gray-800">{task.title}</h3>
        <div className="flex space-x-2">
          <button 
            onClick={() => onEdit(task)} 
            className="text-gray-500 hover:text-blue-600 transition-colors"
          >
            <Pencil size={18} />
          </button>
          <button 
            onClick={() => onDelete(task._id)} 
            className="text-gray-500 hover:text-red-600 transition-colors"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>
      
      <p className="text-gray-600 text-sm mb-3 line-clamp-2">{task.description}</p>
      
      <div className="flex flex-wrap gap-2 text-xs mb-3">
        <span className={`px-2 py-1 rounded-full font-medium ${statusColors[task.status] || 'bg-gray-100'}`}>
          {task.status}
        </span>
        <span className={`px-2 py-1 rounded-full font-medium ${priorityColors[task.priority] || 'bg-gray-100'}`}>
          {task.priority}
        </span>
        <span className="px-2 py-1 rounded-full bg-indigo-100 text-indigo-800 font-medium">
          {task.category}
        </span>
      </div>

      <div className="text-xs text-gray-400">
        Due: {format(new Date(task.dueDate), 'MMM d, yyyy')}
      </div>
    </div>
  );
};

TaskCard.propTypes = {
  task: PropTypes.object.isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};

export default TaskCard;
