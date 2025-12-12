'use client';

import { useState } from 'react';
import { PantryItem } from './PantryTracker';
import { BarcodeScanner } from './BarcodeScanner';
import { UPCService } from '@/services/upcService';

interface AddItemFormProps {
  onAddItem: (item: Omit<PantryItem, 'id' | 'created_at' | 'updated_at'>) => void;
}

export function AddItemForm({ onAddItem }: AddItemFormProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [showScanner, setShowScanner] = useState(false);
  const [isLoadingUPC, setIsLoadingUPC] = useState(false);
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

  const handleBarcodeScan = async (upc: string) => {
    setShowScanner(false);
    setIsLoadingUPC(true);

    try {
      // Validate UPC format
      if (!UPCService.isValidUPC(upc)) {
        alert('Invalid barcode format. Please try scanning again.');
        return;
      }

      // Look up product information
      const productInfo = await UPCService.lookupProduct(upc);

      if (productInfo) {
        // Auto-populate form with product data
        setFormData(prev => ({
          ...prev,
          name: productInfo.title || prev.name,
          brand: productInfo.brand || prev.brand,
        }));

        alert(`Found product: ${productInfo.title}${productInfo.brand ? ` by ${productInfo.brand}` : ''}`);
      } else {
        alert('Product not found in database. Please enter details manually.');
      }
    } catch (error) {
      console.error('UPC lookup error:', error);
      alert('Failed to look up product. Please enter details manually.');
    } finally {
      setIsLoadingUPC(false);
    }
  };

  const isMobile = () => {
    return typeof window !== 'undefined' &&
           /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
  };

  return (
    <div className="bg-card rounded-xl shadow-lg border border-border p-6 card-hover">
      {!isOpen ? (
        <div className="text-center py-8">
          <button
            onClick={() => setIsOpen(true)}
            className="btn-primary text-primary-foreground px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-xl transition-all duration-200 flex items-center gap-2 mx-auto"
          >
            <span className="text-2xl">+</span>
            Add New Item
          </button>
          <p className="text-muted-foreground mt-3">
            Keep your inventory organized and fresh
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6 animate-fade-in">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <h3 className="text-xl font-bold text-card-foreground">Add New Item</h3>
              {isMobile() && (
                <button
                  type="button"
                  onClick={() => setShowScanner(true)}
                  disabled={isLoadingUPC}
                  className="flex items-center gap-2 bg-primary/10 hover:bg-primary/20 text-primary px-3 py-1 rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
                  title="Scan barcode with camera"
                >
                  {isLoadingUPC ? (
                    <>
                      <div className="loading-spinner w-4 h-4 border-2 border-primary/20 border-t-primary rounded-full"></div>
                      <span>Looking up...</span>
                    </>
                  ) : (
                    <>
                      📷 Scan UPC
                    </>
                  )}
                </button>
              )}
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              ✕
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-card-foreground">
                Item Name *
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                className="w-full px-4 py-3 bg-background border border-input rounded-lg focus:outline-none input-focus text-foreground placeholder:text-muted-foreground"
                placeholder="e.g., Milk, Bread, Apples..."
                required
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-semibold text-card-foreground">
                Brand
              </label>
              <input
                type="text"
                value={formData.brand}
                onChange={(e) => setFormData(prev => ({ ...prev, brand: e.target.value }))}
                className="w-full px-4 py-3 bg-background border border-input rounded-lg focus:outline-none input-focus text-foreground placeholder:text-muted-foreground"
                placeholder="e.g., Organic Valley, Wonder..."
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-semibold text-card-foreground">
                Quantity *
              </label>
              <input
                type="number"
                min="1"
                value={formData.quantity}
                onChange={(e) => setFormData(prev => ({ ...prev, quantity: parseInt(e.target.value) || 1 }))}
                className="w-full px-4 py-3 bg-background border border-input rounded-lg focus:outline-none input-focus text-foreground"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-semibold text-card-foreground">
                Expiration Date *
              </label>
              <input
                type="date"
                value={formData.expiration_date}
                onChange={(e) => setFormData(prev => ({ ...prev, expiration_date: e.target.value }))}
                className="w-full px-4 py-3 bg-background border border-input rounded-lg focus:outline-none input-focus text-foreground"
                required
              />
            </div>
          </div>

          <div className="space-y-3">
            <label className="block text-sm font-semibold text-card-foreground">
              Storage Location *
            </label>
            <div className="flex flex-col sm:flex-row gap-4">
              <label className="flex items-center space-x-3 p-4 bg-background border border-input rounded-lg cursor-pointer hover:bg-accent transition-colors">
                <input
                  type="radio"
                  value="pantry"
                  checked={formData.location === 'pantry'}
                  onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value as 'pantry' }))}
                  className="w-4 h-4 text-primary focus:ring-primary"
                />
                <div>
                  <span className="font-medium text-card-foreground">🥫 Pantry</span>
                  <p className="text-sm text-muted-foreground">Dry goods, canned items</p>
                </div>
              </label>
              <label className="flex items-center space-x-3 p-4 bg-background border border-input rounded-lg cursor-pointer hover:bg-accent transition-colors">
                <input
                  type="radio"
                  value="refrigerator"
                  checked={formData.location === 'refrigerator'}
                  onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value as 'refrigerator' }))}
                  className="w-4 h-4 text-primary focus:ring-primary"
                />
                <div>
                  <span className="font-medium text-card-foreground">🧊 Refrigerator</span>
                  <p className="text-sm text-muted-foreground">Fresh items, dairy, meats</p>
                </div>
              </label>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <button
              type="submit"
              className="btn-primary text-primary-foreground px-8 py-3 rounded-xl font-semibold hover:shadow-xl transition-all duration-200"
            >
              Add Item
            </button>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="btn-secondary px-8 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-200"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Barcode Scanner Modal */}
      <BarcodeScanner
        isActive={showScanner}
        onScan={handleBarcodeScan}
        onClose={() => setShowScanner(false)}
      />
    </div>
  );
}
