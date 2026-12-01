import { useEffect, useMemo, useState } from "react";
import { Search, Package, Edit, Trash2, Plus, X, } from "lucide-react";
import api from "../services/api";

function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState(null);

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [sortOrder, setSortOrder] = useState("default");
  const [currentPage, setCurrentPage] = useState(1);

  const productsPerPage = 6;

  const emptyForm = {
    name: "",
    description: "",
    price: "",
    category: "",
    brand: "",
    image: "",
    stock: "",
  };

  const [form, setForm] = useState(emptyForm);

  const fetchProducts = async () => {
    try {
      const response = await api.get("/products");

      setProducts(
        Array.isArray(response.data)
          ? response.data
          : response.data.products || []
      );
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to load products"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const payload = {
      ...form,
      price: Number(form.price),
      stock: Number(form.stock),
    };

    try {
      if (editingId) {
        await api.put(`/products/${editingId}`, payload);
        alert("Product updated successfully");
      } else {
        await api.post("/products", payload);
        alert("Product added successfully");
      }

      setForm(emptyForm);
      setEditingId(null);
      await fetchProducts();
    } catch (err) {
      setError(
        err.response?.data?.message || "Product operation failed"
      );
    }
  };

  const handleEdit = (product) => {
    setEditingId(product._id);

    setForm({
      name: product.name,
      description: product.description,
      price: String(product.price),
      category: product.category,
      brand: product.brand || "",
      image: product.image || "",
      stock: String(product.stock),
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) {
      return;
    }

    try {
      await api.delete(`/products/${id}`);
      setProducts((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      setError(err.response?.data?.message || "Delete failed");
    }
  };

  const categories = useMemo(
    () => [
      "All",
      ...new Set(products.map((p) => p.category).filter(Boolean)),
    ],
    [products]
  );

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesSearch = product.name
        ?.toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        categoryFilter === "All" ||
        product.category === categoryFilter;

      return matchesSearch && matchesCategory;
    });

    if (sortOrder === "low-high") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortOrder === "high-low") {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [products, search, categoryFilter, sortOrder]);

  const totalPages = Math.ceil(
    filteredProducts.length / productsPerPage
  );

  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * productsPerPage,
    currentPage * productsPerPage
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [search, categoryFilter, sortOrder]);

  if (loading) return <p>Loading products...</p>;

  return (
    <div className="admin-products">
      <div className="products-page-header">
        <div>
          <h1>Product Management</h1>
          <p>Manage your ShopSphere product inventory.</p>
        </div>

        <div className="products-count">
          <Package size={20} />
          {products.length} Products
        </div>
      </div>

      {/* Product Form */}
      <form onSubmit={handleSubmit} className="admin-product-form">
        <h2>
          {editingId ? "Edit Product" : "Add New Product"}
        </h2>

        <div className="product-form-grid">
          <input
            name="name"
            placeholder="Product Name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <input
            name="price"
            type="number"
            min="0"
            step="0.01"
            placeholder="Price"
            value={form.price}
            onChange={handleChange}
            required
          />

          <input
            name="category"
            placeholder="Category"
            value={form.category}
            onChange={handleChange}
            required
          />

          <input
            name="brand"
            placeholder="Brand"
            value={form.brand}
            onChange={handleChange}
          />

          <input
            name="image"
            placeholder="Image URL"
            value={form.image}
            onChange={handleChange}
          />

          <input
            name="stock"
            type="number"
            min="0"
            placeholder="Stock"
            value={form.stock}
            onChange={handleChange}
            required
          />

          <textarea
            className="product-description-input"
            name="description"
            placeholder="Product Description"
            value={form.description}
            onChange={handleChange}
            required
          />
        </div>

        {error && <p className="error-message">{error}</p>}

        <div className="product-form-actions">
          <button type="submit" className="product-primary-button">
            {editingId ? (
              <Edit size={17} />
            ) : (
              <Plus size={17} />
            )}
            {editingId ? "Update Product" : "Add Product"}
          </button>

          {editingId && (
            <button
              type="button"
              className="product-cancel-button"
              onClick={() => {
                setEditingId(null);
                setForm(emptyForm);
                setError("");
              }}
            >
              <X size={17} />
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* Search and Filters */}
      <div className="products-toolbar">
        <div className="products-search">
          <Search size={19} />
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category === "All" ? "All Categories" : category}
            </option>
          ))}
        </select>

        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
        >
          <option value="default">Default Sorting</option>
          <option value="low-high">Price: Low to High</option>
          <option value="high-low">Price: High to Low</option>
        </select>
      </div>

      {/* Product List */}
      <div className="products-list-heading">
        <h2>All Products</h2>
        <span>{filteredProducts.length} results</span>
      </div>

      <div className="admin-product-list">
        {paginatedProducts.length === 0 ? (
          <p className="products-empty">
            No products found.
          </p>
        ) : (
          paginatedProducts.map((product) => (
            <div className="admin-product-item" key={product._id}>
              <div className="admin-product-info">
                {product.image ? (
                  <img
                    src={product.image}
                    alt={product.name}
                    className="admin-product-image"
                  />
                ) : (
                  <div className="admin-product-placeholder">
                    <Package size={28} />
                  </div>
                )}

                <div>
                  <h3>{product.name}</h3>
                  <p>₹{product.price}</p>
                  <p>Category: {product.category}</p>

                  <span
                    className={`stock-badge ${
                      product.stock > 10
                        ? "in-stock"
                        : product.stock > 0
                        ? "low-stock"
                        : "out-stock"
                    }`}
                  >
                    {product.stock > 10
                      ? "In Stock"
                      : product.stock > 0
                      ? "Low Stock"
                      : "Out of Stock"}
                  </span>

                  <small>Quantity: {product.stock}</small>
                </div>
              </div>

              <div className="admin-product-buttons">
                <button
                  className="edit-product-button"
                  onClick={() => handleEdit(product)}
                >
                  <Edit size={16} />
                  Edit
                </button>

                <button
                  className="delete-product-button"
                  onClick={() => handleDelete(product._id)}
                >
                  <Trash2 size={16} />
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="products-pagination">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((page) => page - 1)}
          >
            Previous
          </button>

          <span>
            Page {currentPage} of {totalPages}
          </span>

          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((page) => page + 1)}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}

export default AdminProducts;
