import { NextResponse } from "next/server";

type Product = {
  id: number;
  name: string;
  price: number;
  stock: number;
};

// Mock database (in-memory)
let products: Product[] = [
  { id: 1, name: "Laptop", price: 60000, stock: 12 },
];

export async function GET() {
  return NextResponse.json(products);
}

export async function POST(request: Request) {
  const body = await request.json();
  products.push(body);
  return NextResponse.json({ success: true });
}

export async function PUT(request: Request) {
  const body = await request.json();
  products = products.map((p) =>
    p.id === body.id ? body : p
  );
  return NextResponse.json({ success: true });
}

export async function DELETE(request: Request) {
  const { id } = await request.json();
  products = products.filter((p) => p.id !== id);
  return NextResponse.json({ success: true });
}
