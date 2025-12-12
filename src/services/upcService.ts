// UPC Database API service
// Using UPC Item DB (https://upcitemdb.com/) - free tier available

export interface ProductInfo {
  title: string;
  brand?: string;
  description?: string;
  category?: string;
  images?: string[];
  upc: string;
}

export class UPCService {
  private static readonly API_BASE_URL = 'https://api.upcitemdb.com/prod/trial/lookup';

  /**
   * Look up product information by UPC code
   * @param upc - The UPC code to look up
   * @returns Product information or null if not found
   */
  static async lookupProduct(upc: string): Promise<ProductInfo | null> {
    try {
      const response = await fetch(`${this.API_BASE_URL}?upc=${upc}`);

      if (!response.ok) {
        console.warn(`UPC lookup failed with status: ${response.status}`);
        return null;
      }

      const data = await response.json();

      // Check if we have valid results
      if (!data.items || data.items.length === 0) {
        console.log(`No product found for UPC: ${upc}`);
        return null;
      }

      const item = data.items[0];

      return {
        title: item.title || 'Unknown Product',
        brand: item.brand || undefined,
        description: item.description || undefined,
        category: item.category || undefined,
        images: item.images || [],
        upc: upc
      };
    } catch (error) {
      console.error('Error looking up UPC:', error);
      return null;
    }
  }

  /**
   * Validate UPC format (basic validation)
   * @param upc - The UPC code to validate
   * @returns true if valid format
   */
  static isValidUPC(upc: string): boolean {
    // Remove any spaces or dashes
    const cleanUPC = upc.replace(/[\s-]/g, '');

    // UPC should be 12 digits (UPC-A) or 13 digits (EAN-13)
    return /^\d{12,13}$/.test(cleanUPC);
  }

  /**
   * Format UPC for display
   * @param upc - The UPC code to format
   * @returns formatted UPC string
   */
  static formatUPC(upc: string): string {
    const cleanUPC = upc.replace(/[\s-]/g, '');
    // Add dashes for readability (UPC-A format)
    if (cleanUPC.length === 12) {
      return `${cleanUPC.slice(0, 1)}-${cleanUPC.slice(1, 6)}-${cleanUPC.slice(6, 11)}-${cleanUPC.slice(11)}`;
    }
    return cleanUPC;
  }
}
