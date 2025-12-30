"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

import { useQuery } from "@tanstack/react-query";
import { fetchProducts } from "../../lib/api";

export default function AnalyticsPage() {
  const { data: products = [] } = useQuery({
    queryKey: ["products"],   // 🔑 SAME KEY
    queryFn: fetchProducts,
  });

  const data = products.map((product: any) => ({
    name: product.name,
    stock: product.stock,     // ✅ USE STOCK
  }));

  return (
    <div>
      <h1>Analytics</h1>
      <p>Stock overview of products</p>

      <BarChart width={500} height={300} data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="stock" fill="#8884d8" />
      </BarChart>
    </div>
  );
}
