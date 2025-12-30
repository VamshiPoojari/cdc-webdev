"use client";

import { createContext, useContext, useState, useEffect } from "react";

type Product = {
  id: number;
  name: string;
  price: number;
  stock: number;
};

type ProductContextType = {
  products: Product[];
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: number) => void;
};

const ProductContext = createContext<ProductContextType | null>(null);

export function ProductProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>([ ]);
  // Load products from localStorage on first load
    useEffect(() => {
    const storedProducts = localStorage.getItem("products");
    if (storedProducts) {
        setProducts(JSON.parse(storedProducts));
    }
    }, []);
    // Save products to localStorage whenever they change
    useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
    }, [products]);

  const addProduct = (product: Product) => {
    setProducts((prev) => [...prev, product]);
  };

  const updateProduct = (updatedProduct: Product) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === updatedProduct.id ? updatedProduct : p))
    );
  };

  const deleteProduct = (id: number) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <ProductContext.Provider
      value={{ products, addProduct, updateProduct, deleteProduct }}
    >
      {children}
    </ProductContext.Provider>
  );
}

export function useProducts() {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error("useProducts must be used inside ProductProvider");
  }
  return context;
}
