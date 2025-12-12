'use client';

import { useState } from 'react';
import { PantryItem } from './PantryTracker';

interface AddItemFormProps {
  onAddItem: (item: Omit<PantryItem, 'id' | 'created_at' | 'updated_at'>) => void;
}

export function AddItemForm({ onAddItem }: AddItemFormProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    brand: '',
    quantity: 1,
    expiration_date: '',
    location: 'pantry' as 'pantry' | 'refrigerator',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.expiration_date) return;

    onAddItem({
      name: formData.name.trim(),
      brand: formData.brand.trim(),
      quantity: formData.quantity,
      expiration_date: formData.expiration_date,
      location: formData.location,
    });

    setFormData({
      name: '',
      brand: '',
      quantity: 1,
      expiration_date: '',
      location: 'pantry',
    });
    setIsOpen(false);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      {!isOpen ? (
        <div className="text-center">
          <button
            onClick={() => setIsOpen(true)}
            className="bg-green-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-green-700 transition-colors"
          >
            + Add New Item
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900">Add New Item</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Item Name *
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Brand
              </label>
              <input
                type="text"
                value={formData.brand}
                onChange={(e) => setFormData(prev => ({ ...prev, brand: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Quantity *
              </label>
              <input
                type="number"
                min="1"
                value={formData.quantity}
                onChange={(e) => setFormData(prev => ({ ...prev, quantity: parseInt(e.target.value) || 1 }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Expiration Date *
              </label>
              <input
                type="date"
                value={formData.expiration_date}
                onChange={(e) => setFormData(prev => ({ ...prev, expiration_date: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Location *
            </label>
            <div className="flex space-x-4">
              <label className="flex items-center">
                <input
                  type="radio"
                  value="pantry"
                  checked={formData.location === 'pantry'}
                  onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value as 'pantry' }))}
                  className="mr-2"
                />
                Pantry
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  value="refrigerator"
                  checked={formData.location === 'refrigerator'}
                  onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value as 'refrigerator' }))}
                  className="mr-2"
                />
                Refrigerator
              </label>
            </div>
          </div>

          <div className="flex space-x-3 pt-4">
            <button
              type="submit"
              className="bg-green-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-green-700 transition-colors"
            >
              Add Item
            </button>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="bg-gray-300 text-gray-700 px-6 py-2 rounded-lg font-medium hover:bg-gray-400 transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
