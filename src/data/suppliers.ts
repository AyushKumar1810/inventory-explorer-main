export interface Supplier {
  id: number;
  name: string;
  city: string;
}

export const suppliers: Supplier[] = [
  { id: 1, name: "Alpha Electronics", city: "Mumbai" },
  { id: 2, name: "Beta Metals", city: "Delhi" },
  { id: 3, name: "Gamma Textiles", city: "Bangalore" },
  { id: 4, name: "Delta Chemicals", city: "Chennai" },
  { id: 5, name: "Epsilon Plastics", city: "Pune" },
];
