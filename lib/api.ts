export async function fetchProducts() {
  const res = await fetch("/api/products");

  if (!res.ok) {
    throw new Error("Failed to fetch products");
  }

  return res.json();
}

export async function createProduct(product: any) {
  const res = await fetch("/api/products", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product),
  });

  if (!res.ok) throw new Error("Failed to create product");
}

export async function updateProductAPI(product: any) {
  const res = await fetch("/api/products", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product),
  });

  if (!res.ok) throw new Error("Failed to update product");
}

export async function deleteProductAPI(id: number) {
  const res = await fetch("/api/products", {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id }),
  });

  if (!res.ok) throw new Error("Failed to delete product");
}

export async function uploadImageToCloudinary(imageFile: File) {
  const formData = new FormData();

  formData.append("file", imageFile);
  formData.append("upload_preset", "product_images"); // 👈 your preset name
  formData.append("folder", "ecommerce-products");

  const res = await fetch(
    "https://api.cloudinary.com/v1_1/dtgll40qq/image/upload",
    {
      method: "POST",
      body: formData,
    }
  );

  if (!res.ok) {
    throw new Error("Image upload failed");
  }

  const data = await res.json();
  return data.secure_url; // ✅ image URL
}
