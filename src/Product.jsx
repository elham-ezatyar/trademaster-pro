import { useState } from "react";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const emptyForm = {
    name: "",
    code: "",
    category: "",
    purchasePrice: "",
    sellingPrice: "",
    quantity: "",
  };

  const [form, setForm] = useState(emptyForm);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (editingId !== null) {
      setProducts((previous) =>
        previous.map((p) =>
          p.id === editingId ? { ...form, id: editingId } : p
        )
      );
    } else {
      setProducts((previous) => [
        ...previous,
        { ...form, id: Date.now() },
      ]);
    }

    setForm(emptyForm);
    setShowForm(false);
    setEditingId(null);
  }

  function editProduct(product) {
    setForm({
      name: product.name,
      code: product.code,
      category: product.category,
      purchasePrice: product.purchasePrice,
      sellingPrice: product.sellingPrice,
      quantity: product.quantity,
    });

    setEditingId(product.id);
    setShowForm(true);
  }

  function deleteProduct(id) {
    if (window.confirm("Are you sure you want to delete this product?")) {
      setProducts((previous) =>
        previous.filter((p) => p.id !== id)
      );
    }
  }

  const filteredProducts = products.filter((p) =>
    `${p.name} ${p.code} ${p.category}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  function closeForm() {
    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
  }

  return (
    <div className="products-page">
      <div className="products-header">
        <div>
          <h1>Products Management</h1>
          <p>Manage and organize your products.</p>
        </div>

        <button
          className="add-product-btn"
          onClick={() => {
            setForm(emptyForm);
            setEditingId(null);
            setShowForm(true);
          }}
        >
          + Add Product
        </button>
      </div>

      <div className="products-toolbar">
        <input
          type="search"
          placeholder="Search products by name, code or category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <span>{products.length} Products</span>
      </div>

      {showForm && (
        <form className="product-form" onSubmit={handleSubmit}>
          <h2>{editingId !== null ? "Edit Product" : "Add New Product"}</h2>

          <input
            name="name"
            placeholder="Product Name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <input
            name="code"
            placeholder="Product Code"
            value={form.code}
            onChange={handleChange}
            required
          />

          <input
            name="category"
            placeholder="Category"
            value={form.category}
            onChange={handleChange}
          />

          <input
            name="purchasePrice"
            type="number"
            min="0"
            step="any"
            placeholder="Purchase Price"
            value={form.purchasePrice}
            onChange={handleChange}
            required
          />

          <input
            name="sellingPrice"
            type="number"
            min="0"
            step="any"
            placeholder="Selling Price"
            value={form.sellingPrice}
            onChange={handleChange}
            required
          />

          <input
            name="quantity"
            type="number"
            min="0"
            step="1"
            placeholder="Quantity"
            value={form.quantity}
            onChange={handleChange}
            required
          />

          <button type="submit">
            {editingId !== null ? "Update Product" : "Save Product"}
          </button>

          <button type="button" onClick={closeForm}>
            Cancel
          </button>
        </form>
      )}

      <div className="products-table-container">
        <table className="products-table">
          <thead>
            <tr>
              <th>Product Name</th>
              <th>Product Code</th>
              <th>Category</th>
              <th>Purchase Price</th>
              <th>Selling Price</th>
              <th>Quantity</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredProducts.map((product) => (
              <tr key={product.id}>
                <td>{product.name}</td>
                <td>{product.code}</td>
                <td>{product.category || "—"}</td>
                <td>{product.purchasePrice}</td>
                <td>{product.sellingPrice}</td>
                <td>{product.quantity}</td>
                <td>
                  <div className="product-actions">
                    <button onClick={() => editProduct(product)}>
                      Edit
                    </button>
                    <button onClick={() => deleteProduct(product.id)}>
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredProducts.length === 0 && (
          <div className="empty-products">
            <h3>No products found</h3>
            <p>
              {search
                ? "No products match your search."
                : "No products have been added yet. Add your first product."}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}