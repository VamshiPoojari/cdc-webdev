"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchProducts } from "../../lib/api";
import { useState } from "react";
import { z } from "zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createProduct,
  updateProductAPI,
  deleteProductAPI,
} from "../../lib/api";
import { uploadImageToCloudinary } from "../../lib/api";


const productSchema = z.object({
  name: z.string().min(1, "Product name is required"),
  price: z.number().min(1, "Price must be greater than 0"),
  stock: z.number().min(0, "Stock cannot be negative"),
});

export default function ProductsPage() {
  const queryClient = useQueryClient();

  const {
      data: products = [],
      isLoading,
      isError,
    } = useQuery({
      queryKey: ["products"],
      queryFn: fetchProducts,
    });

  const createMutation = useMutation({
    mutationFn: createProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
  });

  const updateMutation = useMutation({
    mutationFn: updateProductAPI,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteProductAPI,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
  });
    
  const [errors, setErrors] = useState<any>({});
  const [editingId, setEditingId] = useState<number | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();

    const parsedPrice = Number(price);
    const parsedStock = Number(stock);

    const validation = productSchema.safeParse({
        name,
        price: parsedPrice,
        stock: parsedStock,
    });

    if (!validation.success) {
        const fieldErrors: any = {};
        validation.error.issues.forEach((err) => {
        const fieldName = err.path[0];
        if (fieldName) {
            fieldErrors[fieldName] = err.message;
        }
        });
        setErrors(fieldErrors);
        return;
    }

    setErrors({});

    let imageUrl = "";

    if (imageFile) {
      imageUrl = await uploadImageToCloudinary(imageFile);
    }

    if (editingId !== null) {
      updateMutation.mutate({
        id: editingId,
        name,
        price: parsedPrice,
        stock: parsedStock,
        imageUrl,
      });
      setEditingId(null);
    } else {
      createMutation.mutate({
        id: Date.now(),
        name,
        price: parsedPrice,
        stock: parsedStock,
        imageUrl,
      });
    }


    setName("");
    setPrice("");
    setStock("");
    setImageFile(null);

  };


  const handleDelete = (id: number) => {
    deleteMutation.mutate(id);
  };
  if (isLoading) {
    return <p>Loading products...</p>;
  }

  if (isError) {
    return <p>Error loading products</p>;
  }

  return (
    <div>
      <h1>Products</h1>
      <p>Manage your products here</p>

      {/* Product Form */}
      <form onSubmit={handleAddProduct}>
        <div>
          <label>Product Name:</label><br />
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          {errors.name && <p style={{ color: "red" }}>{errors.name}</p>}
        </div>

        <div>
          <label>Price:</label><br />
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
          {errors.price && <p style={{ color: "red" }}>{errors.price}</p>}
        </div>

        <div>
          <label>Stock:</label><br />
          <input
            type="number"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
          />
          {errors.stock && <p style={{ color: "red" }}>{errors.stock}</p>}
        </div>

        <div>
          <label>Product Image:</label><br />
          <input
            type="file"
            accept="image/*"
            onChange={(e) => {
              if (e.target.files && e.target.files[0]) {
                setImageFile(e.target.files[0]);
              }
            }}
          />
        </div>

        {imageFile && (
          <p style={{ fontSize: "12px" }}>
            Selected file: {imageFile.name}
          </p>
        )}

        <br />
        <button type="submit">
          {editingId ? "Update Product" : "Add Product"}
        </button>
      </form>

      {/* Product Table */}
      <table
        border={1}
        cellPadding={10}
        style={{ marginTop: "30px", borderCollapse: "collapse" }}
      >
        <thead>
          <tr>
            <th>ID</th>
            <th>Image</th>
            <th>Product Name</th>
            <th>Price (₹)</th>
            <th>Stock</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td>{product.id}</td>
              <td>
                {product.imageUrl ? (
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    style={{
                      width: "60px",
                      height: "60px",
                      objectFit: "cover",
                      borderRadius: "6px",
                    }}
                  />
                ) : (
                  "No Image"
                )}
              </td>

              <td>{product.name}</td>
              <td>{product.price}</td>
              <td>{product.stock}</td>

              <td>
                <button
                  onClick={() => {
                    setEditingId(product.id);
                    setName(product.name);
                    setPrice(String(product.price));
                    setStock(String(product.stock));
                    setErrors({}); 
                  }}
                >
                  Edit
                </button>

                <button
                  style={{ marginLeft: "10px" }}
                  onClick={() => handleDelete(product.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
