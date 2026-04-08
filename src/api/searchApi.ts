import { inventory, InventoryItem } from "@/data/inventory";

/**
 * GET /search
 * Simulates a REST API endpoint.
 * Supports query params: q, category, minPrice, maxPrice
 * - Case-insensitive search on product_name (partial match)
 * - Multiple filters can be combined
 * - If no filters → return all results
 */
export interface SearchParams {
  q?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
}

export function searchInventory(params: SearchParams): InventoryItem[] {
  let results = [...inventory];

  // Filter by product name (case-insensitive partial match)
  if (params.q && params.q.trim() !== "") {
    const query = params.q.trim().toLowerCase();
    results = results.filter((item) =>
      item.product_name.toLowerCase().includes(query)
    );
  }

  // Filter by category
  if (params.category && params.category !== "all") {
    results = results.filter(
      (item) => item.category.toLowerCase() === params.category!.toLowerCase()
    );
  }

  // Filter by min price
  if (params.minPrice !== undefined && !isNaN(params.minPrice)) {
    results = results.filter((item) => item.price >= params.minPrice!);
  }

  // Filter by max price
  if (params.maxPrice !== undefined && !isNaN(params.maxPrice)) {
    results = results.filter((item) => item.price <= params.maxPrice!);
  }

  return results;
}
