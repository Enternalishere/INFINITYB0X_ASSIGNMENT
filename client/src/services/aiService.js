// Mock AI Service
export const suggestTaskTitle = async (description) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Simple heuristic mock
  const words = description.split(' ');
  if (words.length > 3) {
    return words.slice(0, 3).join(' ') + '...';
  }
  return `Task: ${words[0] || 'New Task'}`;
};
