import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { format } from 'date-fns';

const ActivityLogList = () => {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const res = await api.get('/logs');
        setLogs(res.data);
      } catch (error) {
        console.error("Failed to fetch logs", error);
      }
    };
    fetchLogs();
  }, []);

  return (
    <div className="bg-white rounded-lg shadow p-4 max-h-96 overflow-y-auto">
      <h3 className="text-lg font-semibold mb-4 sticky top-0 bg-white pb-2 border-b">Activity Logs</h3>
      <ul className="space-y-3">
        {logs.map(log => (
          <li key={log._id} className="text-sm border-b border-gray-100 pb-2">
            <div className="flex justify-between text-xs text-gray-500 mb-1">
              <span className="font-bold text-gray-700">{log.action}</span>
              <span>{format(new Date(log.createdAt), 'MMM d, HH:mm')}</span>
            </div>
            <p className="text-gray-600">{log.details}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ActivityLogList;
