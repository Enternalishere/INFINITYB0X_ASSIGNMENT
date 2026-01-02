import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { suggestTaskTitle } from '../services/aiService';
import { Sparkles, Loader2 } from 'lucide-react';

const AIPanel = ({ description, onSuggestion }) => {
  const [loading, setLoading] = useState(false);
  const [suggestion, setSuggestion] = useState('');

  const handleSuggest = async () => {
    if (!description) return;
    setLoading(true);
    try {
      const result = await suggestTaskTitle(description);
      setSuggestion(result);
    } catch (error) {
      console.error("AI Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-indigo-50 p-4 rounded-md border border-indigo-100 mb-4">
      <div className="flex items-center justify-between mb-2">
        <h4 className="text-sm font-semibold text-indigo-800 flex items-center gap-2">
          <Sparkles size={16} />
          AI Suggestion Panel
        </h4>
      </div>
      
      <p className="text-xs text-indigo-600 mb-2">
        Enter a description and let AI suggest a title.
      </p>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={handleSuggest}
          disabled={!description || loading}
          className="bg-indigo-600 text-white text-xs px-3 py-1.5 rounded-md hover:bg-indigo-700 disabled:opacity-50 transition-colors flex items-center gap-1"
        >
          {loading ? <Loader2 size={12} className="animate-spin" /> : 'Suggest Title'}
        </button>
      </div>

      {suggestion && (
        <div className="mt-3 bg-white p-2 rounded border border-indigo-100 flex justify-between items-center">
          <span className="text-sm text-gray-700 font-medium">{suggestion}</span>
          <button
            type="button"
            onClick={() => onSuggestion(suggestion)}
            className="text-xs text-indigo-600 hover:underline ml-2"
          >
            Use
          </button>
        </div>
      )}
    </div>
  );
};

AIPanel.propTypes = {
  description: PropTypes.string,
  onSuggestion: PropTypes.func.isRequired,
};

export default AIPanel;
