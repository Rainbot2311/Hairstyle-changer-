import React from 'react';

interface PersonalityInputProps {
  value: string;
  onChange: (value: string) => void;
}

const personalityTags = ["Professional", "Casual", "Edgy", "Creative", "Low-maintenance", "Bold", "Elegant", "Sporty"];

export const PersonalityInput: React.FC<PersonalityInputProps> = ({ value, onChange }) => {

  const handleTagClick = (tag: string) => {
    const newValues = new Set(value.split(',').map(v => v.trim()).filter(Boolean));
    newValues.add(tag);
    onChange(Array.from(newValues).join(', '));
  };

  return (
    <div className="w-full">
      <label htmlFor="personality" className="text-lg font-semibold text-gray-200 mb-2 block">
        Describe Your Personality & Style
      </label>
      <textarea
        id="personality"
        name="personality"
        rows={4}
        className="w-full p-4 bg-gray-800 border-2 border-gray-700 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors duration-300 placeholder-gray-500"
        placeholder="e.g., Adventurous, creative, and love the outdoors. I prefer low-maintenance but stylish looks."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      <p className="text-xs text-gray-500 mt-2">
        The more detail you provide (at least 15 characters), the better the AI can tailor your hairstyle.
      </p>
      <div className="mt-4">
        <p className="text-sm text-gray-400 mb-2">Need ideas? Click some tags:</p>
        <div className="flex flex-wrap gap-2">
          {personalityTags.map((tag) => (
            <button
              key={tag}
              onClick={() => handleTagClick(tag)}
              className="px-3 py-1 bg-gray-700 text-gray-300 text-sm font-medium rounded-full hover:bg-purple-600 hover:text-white transition-colors duration-200"
            >
              {tag}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};