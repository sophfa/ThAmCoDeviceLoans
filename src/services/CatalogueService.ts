export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  description?: string;
  inStock: boolean;
  createdAt: string;
}

const BASE_URL = import.meta.env.VITE_API_BASE_URL + "/products";

export async function fetchCatalogue(): Promise<Product[]> {
  const response = await fetch(BASE_URL);
  if (!response.ok) throw new Error("Failed to fetch catalogue");
  const body = await response.json();
  return body.data ?? []; // your API returns { success, data: [...] }
}
