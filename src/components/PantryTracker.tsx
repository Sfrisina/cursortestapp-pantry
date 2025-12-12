'use client';

import { useState, useEffect } from 'react';
import { ItemList } from './ItemList';
import { AddItemForm } from './AddItemForm';
import { supabase } from '@/lib/supabase';

export interface PantryItem {
  id: string;
  name: string;
  brand: string;
  quantity: number;
  expiration_date: string;
  location: 'pantry' | 'refrigerator';
  created_at: string;
  updated_at: string;
}

export function PantryTracker() {
  const [items, setItems] = useState<PantryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'pantry' | 'refrigerator'>('all');

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      const { data, error } = await supabase
        .from('pantry_items')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setItems(data || []);
    } catch (error) {
      console.error('Error fetching items:', error);
    } finally {
      setLoading(false);
    }
  };

  const addItem = async (item: Omit<PantryItem, 'id' | 'created_at' | 'updated_at'>) => {
    try {
      const { data, error } = await supabase
        .from('pantry_items')
        .insert([item])
        .select()
        .single();

      if (error) throw error;
      setItems(prev => [data, ...prev]);
    } catch (error) {
      console.error('Error adding item:', error);
    }
  };

  const updateItem = async (id: string, updates: Partial<PantryItem>) => {
    try {
      const { data, error } = await supabase
        .from('pantry_items')
        .update(updates)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      setItems(prev => prev.map(item => item.id === id ? data : item));
    } catch (error) {
      console.error('Error updating item:', error);
    }
  };

  const deleteItem = async (id: string) => {
    try {
      const { error } = await supabase
        .from('pantry_items')
        .delete()
        .eq('id', id);

      if (error) throw error;
      setItems(prev => prev.filter(item => item.id !== id));
    } catch (error) {
      console.error('Error deleting item:', error);
    }
  };

  const filteredItems = items.filter(item => {
    if (filter === 'all') return true;
    return item.location === filter;
  });

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="loading-spinner w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full"></div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fade-in">
      {/* Filter Buttons */}
      <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
        <button
          onClick={() => setFilter('all')}
          className={`px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-200 card-hover ${
            filter === 'all'
              ? 'btn-primary text-primary-foreground shadow-lg'
              : 'bg-card text-card-foreground hover:bg-accent border border-border'
          }`}
        >
          All Items ({items.length})
        </button>
        <button
          onClick={() => setFilter('refrigerator')}
          className={`px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-200 card-hover ${
            filter === 'refrigerator'
              ? 'btn-primary text-primary-foreground shadow-lg'
              : 'bg-card text-card-foreground hover:bg-accent border border-border'
          }`}
        >
          🧊 Refrigerator ({items.filter(i => i.location === 'refrigerator').length})
        </button>
        <button
          onClick={() => setFilter('pantry')}
          className={`px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-200 card-hover ${
            filter === 'pantry'
              ? 'btn-primary text-primary-foreground shadow-lg'
              : 'bg-card text-card-foreground hover:bg-accent border border-border'
          }`}
        >
          🥫 Pantry ({items.filter(i => i.location === 'pantry').length})
        </button>
      </div>

      {/* Add Item Form */}
      <AddItemForm onAddItem={addItem} />

      {/* Items List */}
      <ItemList
        items={filteredItems}
        onUpdateItem={updateItem}
        onDeleteItem={deleteItem}
      />
    </div>
  );
}
