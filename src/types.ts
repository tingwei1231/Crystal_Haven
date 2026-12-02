export type Status = 'available' | 'reserved' | 'sold' | 'hidden';
export interface Crystal {
  id: string; slug: string; name: string; category: string; description: string; priceTwd: number | null;
  status: Status; featured: boolean; isSample: boolean; images: string[]; sizeText: string | null; weightGrams: number | null; updatedAt: string;
  subtitle?: string; tags?: string[]; videos?: string[];
  dimensionsMm?: { width: number; height: number; depth: number };
}
export interface Service {
  id: string; name: string; description: string; availableMaterials: string[]; availableSizes: string[];
  availableFonts: string[]; startingPriceTwd: number | null; turnaroundNote: string; images: string[]; enabled: boolean; isSample: boolean;
  subtitle?: string; tags?: string[];
}
export interface Inquiry {
  service: string; material: string; size: string; font: string; text: string; quantity: string; delivery: string; date: string; notes: string;
  shape?: '方章' | '圓章'; cut?: '陰刻' | '陽刻';
}
