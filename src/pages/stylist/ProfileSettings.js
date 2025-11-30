import React from 'react';
import { Plus, X } from 'lucide-react';

const ProfileSettings = () => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Profile Settings</h2>
        <button className="text-purple-600 font-medium">Save Changes</button>
      </div>

      <div className="space-y-6">
        <div className="flex items-center gap-6">
          <img
            src="https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=200&h=200&fit=crop"
            alt="Profile"
            className="w-24 h-24 rounded-full object-cover"
          />
          <div>
            <button className="bg-purple-600 text-white px-4 py-2 rounded-lg font-medium mb-2">
              Change Photo
            </button>
            <p className="text-sm text-gray-600">JPG or PNG. Max 5MB.</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
            <input
              type="text"
              defaultValue="Jasmine Williams"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Specialty</label>
            <input
              type="text"
              defaultValue="Braids & Protective Styles"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Bio</label>
          <textarea
            rows="4"
            defaultValue="Specializing in knotless braids, box braids, and cornrows. 8+ years experience creating beautiful protective styles."
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
          />
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
            <input
              type="text"
              defaultValue="Atlanta, GA"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
            <input
              type="tel"
              defaultValue="(404) 555-0123"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
            />
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-gray-900 mb-3">Services & Pricing</h3>
          <div className="space-y-3">
            {[
              { name: "Knotless Braids", price: "$180", duration: "4-5 hrs" },
              { name: "Box Braids", price: "$150", duration: "3-4 hrs" },
              { name: "Cornrows", price: "$85", duration: "2 hrs" }
            ].map((service, i) => (
              <div key={i} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <input type="text" value={service.name} className="flex-1 px-3 py-2 border border-gray-300 rounded-lg" />
                <input type="text" value={service.price} className="w-24 px-3 py-2 border border-gray-300 rounded-lg" />
                <input type="text" value={service.duration} className="w-32 px-3 py-2 border border-gray-300 rounded-lg" />
                <button className="text-red-600 hover:bg-red-50 p-2 rounded">
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
            <button className="text-purple-600 font-medium flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Add Service
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileSettings;