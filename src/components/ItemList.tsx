'use client';

import { useState } from 'react';
import { PantryItem } from './PantryTracker';

interface ItemListProps {
  items: PantryItem[];
  onUpdateItem: (id: string, updates: Partial<PantryItem>) => void;
  onDeleteItem: (id: string) => void;
}

export function ItemList({ items, onUpdateItem, onDeleteItem }: ItemListProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<PantryItem>>({});

  const startEditing = (item: PantryItem) => {
    setEditingId(item.id);
    setEditForm(item);
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditForm({});
  };

  const saveEdit = () => {
    if (editingId && editForm.name?.trim()) {
      onUpdateItem(editingId, editForm);
      setEditingId(null);
      setEditForm({});
    }
  };

  const isExpiringSoon = (expirationDate: string) => {
    const today = new Date();
    const expDate = new Date(expirationDate);
    const daysUntilExpiration = Math.ceil((expDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    return daysUntilExpiration <= 7 && daysUntilExpiration >= 0;
  };

  const isExpired = (expirationDate: string) => {
    const today = new Date();
    const expDate = new Date(expirationDate);
    return expDate < today;
  };

  if (items.length === 0) {
    return (
      <div className="bg-card rounded-xl shadow-lg border border-border p-12 text-center card-hover">
        <div className="max-w-md mx-auto">
          <div className="text-6xl mb-4">📦</div>
          <h3 className="text-xl font-semibold text-card-foreground mb-2">No items found</h3>
          <p className="text-muted-foreground">
            Your inventory is empty. Add your first item above to get started with smart inventory management!
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-xl shadow-lg border border-border overflow-hidden card-hover">
      <div className="px-6 py-5 bg-muted/50 border-b border-border">
        <h2 className="text-xl font-bold text-card-foreground">Your Items</h2>
        <p className="text-sm text-muted-foreground mt-1">
          {items.length} item{items.length !== 1 ? 's' : ''} in your inventory
        </p>
      </div>

      <div className="divide-y divide-border">
        {items.map((item) => (
          <div key={item.id} className="p-6 hover:bg-gray-50">
            {editingId === item.id ? (
              // Edit Mode
              <div className="space-y-3">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={editForm.name || ''}
                    onChange={(e) => setEditForm(prev => ({ ...prev, name: e.target.value }))}
                    className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Item name"
                  />
                  <input
                    type="text"
                    value={editForm.brand || ''}
                    onChange={(e) => setEditForm(prev => ({ ...prev, brand: e.target.value }))}
                    className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Brand"
                  />
                  <input
                    type="number"
                    min="1"
                    value={editForm.quantity || 1}
                    onChange={(e) => setEditForm(prev => ({ ...prev, quantity: parseInt(e.target.value) || 1 }))}
                    className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    type="date"
                    value={editForm.expiration_date || ''}
                    onChange={(e) => setEditForm(prev => ({ ...prev, expiration_date: e.target.value }))}
                    className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={saveEdit}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700"
                  >
                    Save
                  </button>
                  <button
                    onClick={cancelEditing}
                    className="bg-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-400"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              // View Mode
              <div className="p-6 hover:bg-muted/30 transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-3">
                      <h3 className="text-lg font-semibold text-card-foreground truncate">{item.name}</h3>
                      <div className="flex gap-2">
                        {isExpired(item.expiration_date) && (
                          <span className="bg-destructive/10 text-destructive px-3 py-1 rounded-full text-xs font-semibold border border-destructive/20">
                            ⏰ EXPIRED
                          </span>
                        )}
                        {isExpiringSoon(item.expiration_date) && !isExpired(item.expiration_date) && (
                          <span className="bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 px-3 py-1 rounded-full text-xs font-semibold border border-yellow-500/20">
                            ⚠️ EXPIRING SOON
                          </span>
                        )}
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${
                          item.location === 'refrigerator'
                            ? 'bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/20'
                            : 'bg-orange-500/10 text-orange-700 dark:text-orange-400 border-orange-500/20'
                        }`}>
                          {item.location === 'refrigerator' ? '🧊' : '🥫'} {item.location}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                      {item.brand && (
                        <div className="flex items-center gap-2">
                          <span className="text-muted-foreground">Brand:</span>
                          <span className="font-medium text-card-foreground">{item.brand}</span>
                        </div>
                      )}
                      <div className="flex items-center gap-2">
                        <span className="text-muted-foreground">Quantity:</span>
                        <span className="font-medium text-card-foreground">{item.quantity}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-muted-foreground">Expires:</span>
                        <span className={`font-medium ${
                          isExpired(item.expiration_date)
                            ? 'text-destructive'
                            : isExpiringSoon(item.expiration_date)
                            ? 'text-yellow-600 dark:text-yellow-400'
                            : 'text-card-foreground'
                        }`}>
                          {new Date(item.expiration_date).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2 ml-4">
                    <button
                      onClick={() => startEditing(item)}
                      className="btn-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium hover:shadow-lg transition-all duration-200"
                    >
                      ✏️ Edit
                    </button>
                    <button
                      onClick={() => {
                        if (confirm('Are you sure you want to delete this item?')) {
                          onDeleteItem(item.id);
                        }
                      }}
                      className="bg-destructive text-destructive-foreground px-4 py-2 rounded-lg text-sm font-medium hover:bg-destructive/90 transition-all duration-200"
                    >
                      🗑️ Delete
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
