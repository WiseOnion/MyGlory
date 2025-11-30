import React from 'react';
import { Plus, Edit } from 'lucide-react';

const Portfolio = () => {
  const portfolio = [
    "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=300&h=300&fit=crop",
    "https://images.unsplash.com/photo-1487412912498-0447578fcca8?w=300&h=300&fit=crop",
    "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=300&h=300&fit=crop",
    "https://images.unsplash.com/photo-1522337094846-8a818192de1f?w=300&h=300&fit=crop",
    "https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=300&h=300&fit=crop",
    "https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?w=300&h=300&fit=crop"
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">My Portfolio</h2>
        <button className="bg-purple-600 text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2 hover:bg-purple-700 transition-colors">
          <Plus className="w-4 h-4" />
          Add Photo
        </button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {portfolio.map((img, i) => (
          <div key={i} className="relative group">
            <img src={img} alt={`Work ${i+1}`} className="w-full h-48 object-cover rounded-lg" />
            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100">
              <Edit className="w-6 h-6 text-white" />
            </div>
          </div>
        ))}
        <div className="border-2 border-dashed border-gray-300 rounded-lg h-48 flex items-center justify-center cursor-pointer hover:border-purple-400 hover:bg-purple-50 transition-colors">
          <div className="text-center">
            <Plus className="w-8 h-8 text-gray-400 mx-auto mb-2" />
            <p className="text-sm text-gray-600">Add Photo</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Portfolio;