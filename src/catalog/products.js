// The shop's catalog. Prices are in euros, as the supplier sends them.
// category decides the VAT rate class: 'standard', 'reduced' or 'food'.
const products = [
  { id: 'mug', name: 'Ceramic mug', price: 12.5, stock: 40, category: 'standard' },
  { id: 'tee', name: 'Cotton T-shirt', price: 19.99, stock: 25, category: 'standard' },
  { id: 'book', name: 'Pocket guide to Rome', price: 14, stock: 10, category: 'reduced' },
  { id: 'coffee', name: 'Coffee beans 250 g', price: 8.9, stock: 0, category: 'food' },
  { id: 'poster', name: 'Poster 50x70', price: 24, stock: 5, category: 'standard' },
];

export function listProducts() {
  return products.map((p) => ({ ...p }));
}

export function findProduct(id) {
  const product = products.find((p) => p.id === id);
  return product ? { ...product } : undefined;
}
