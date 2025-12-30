import { ProductProvider } from "../context/ProductContext";
import ReactQueryProvider from "../lib/queryClient";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html>
      <body>
        {/* Header */}
        <div style={{ background: "#111", color: "white", padding: "15px" }}>
          <h2>Admin Dashboard</h2>
        </div>

        {/* Main Layout */}
        <div style={{ display: "flex", minHeight: "100vh" }}>
          
          {/* Sidebar */}
          <div
            style={{
              width: "220px",
              background: "#f4f4f4",
              padding: "20px",
            }}
          >
            <p><b>Menu</b></p>
            <p><a href="/products">Products</a></p>
            <p><a href="#">Orders</a></p>
            <p><a href="/analytics">Analytics</a></p>

          </div>

          <ReactQueryProvider>
            <ProductProvider>
              <div style={{ flex: 1, padding: "20px" }}>
                {children}
              </div>
            </ProductProvider>
          </ReactQueryProvider>


        </div>
      </body>
    </html>
  );
}
