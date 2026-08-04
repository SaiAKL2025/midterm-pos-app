import { useMemo, useState } from "react";
import { products as initialProducts, categories } from "./assets/data";
import {
  Cable,
  Headphones,
  Laptop,
  Mouse,
  Settings,
  TabletSmartphone,
} from "lucide-react";
import "./App.css";

function CategoryIcon({ category }) {
  const iconProps = { size: 19, strokeWidth: 2, "aria-hidden": true };

  switch (category?.icon) {
    case "mouse":
      return <Mouse {...iconProps} />;
    case "laptop":
      return <Laptop {...iconProps} />;
    case "tablet-smartphone":
      return <TabletSmartphone {...iconProps} />;
    case "headphones":
      return <Headphones {...iconProps} />;
    case "cable":
      return <Cable {...iconProps} />;
    default:
      return <Settings {...iconProps} />;
  }
}

const money = (value) =>
  new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);

export default function App() {
  const [productList, setProductList] = useState(() =>
    initialProducts.map((product) => ({ ...product })),
  );
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedProductId, setSelectedProductId] = useState("");
  const [amount, setAmount] = useState(0);
  const [purchaseList, setPurchaseList] = useState([]);
  const [error, setError] = useState("");

  const filteredProducts = useMemo(() => {
    if (selectedCategory === "all") return productList;
    return productList.filter(
      (product) => product.category === Number(selectedCategory),
    );
  }, [productList, selectedCategory]);

  const selectedProduct = productList.find(
    (product) => product.id === Number(selectedProductId),
  );

  const grandTotal = purchaseList.reduce(
    (total, item) =>
      total + item.sellPrice * (1 - item.discount / 100) * item.amount,
    0,
  );

  function handleCategoryChange(event) {
    setSelectedCategory(event.target.value);
    setSelectedProductId("");
    setAmount(0);
    setError("");
  }

  function handleProductChange(event) {
    setSelectedProductId(event.target.value);
    setAmount(0);
    setError("");
  }

  function handleAddItem() {
    const quantity = Number(amount);

    if (!selectedProduct) {
      setError("Please select a product.");
      return;
    }

    if (!Number.isInteger(quantity) || quantity <= 0) {
      setError("Amount must be a positive whole number.");
      return;
    }

    if (quantity > selectedProduct.inventory) {
      setError(`Not enough items. Only ${selectedProduct.inventory} left.`);
      return;
    }

    setPurchaseList((currentList) => {
      const existingItem = currentList.find(
        (item) => item.id === selectedProduct.id,
      );

      if (existingItem) {
        return currentList.map((item) =>
          item.id === selectedProduct.id
            ? { ...item, amount: item.amount + quantity }
            : item,
        );
      }

      return [...currentList, { ...selectedProduct, amount: quantity }];
    });

    setProductList((currentProducts) =>
      currentProducts.map((product) =>
        product.id === selectedProduct.id
          ? { ...product, inventory: product.inventory - quantity }
          : product,
      ),
    );

    setAmount(0);
    setError("");
  }

  return (
    <main className="page-shell">
      <section className="pos-card">
        <h1>Item Management App</h1>

        <div className="form-grid">
          <label htmlFor="category">Select Category:</label>
          <select
            id="category"
            value={selectedCategory}
            onChange={handleCategoryChange}
          >
            <option value="all">All</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.title}
              </option>
            ))}
          </select>

          <label htmlFor="product">Select Product:</label>
          <select
            id="product"
            value={selectedProductId}
            onChange={handleProductChange}
          >
            <option value="">Please Select An Item</option>
            {filteredProducts.map((product) => (
              <option key={product.id} value={product.id}>
                {product.title} ({product.inventory} left)
              </option>
            ))}
          </select>

          <label htmlFor="amount">Amount:</label>
          <input
            id="amount"
            type="number"
            min="0"
            step="1"
            value={amount}
            disabled={!selectedProduct}
            onChange={(event) => {
              setAmount(event.target.value);
              setError("");
            }}
          />

          <button
            type="button"
            disabled={!selectedProduct || Number(amount) <= 0}
            onClick={handleAddItem}
          >
            Add Item
          </button>

          <p className="error-message" role="alert" aria-live="polite">
            {error}
          </p>
        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>ID</th>
                <th>Item</th>
                <th>Category</th>
                <th>Price</th>
                <th>Discount</th>
                <th>Amount</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {purchaseList.length === 0 ? (
                <tr>
                  <td className="empty-message" colSpan="8">
                    No purchased items yet
                  </td>
                </tr>
              ) : (
                purchaseList.map((item, index) => {
                  const category = categories.find(
                    (entry) => entry.id === item.category,
                  );
                  const subtotal =
                    item.sellPrice * (1 - item.discount / 100) * item.amount;

                  return (
                    <tr key={item.id}>
                      <td>{index + 1}</td>
                      <td>{item.id}</td>
                      <td>{item.title}</td>
                      <td>
                        <span className="category-cell" title={category?.title}>
                          <CategoryIcon category={category} />
                          <span>{category?.title}</span>
                        </span>
                      </td>
                      <td>{money(item.sellPrice)}</td>
                      <td>{item.discount}%</td>
                      <td>{item.amount}</td>
                      <td>{money(subtotal)}</td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        <p className="grand-total">
          Grand Total: <strong>{money(grandTotal)}</strong>
        </p>
      </section>
    </main>
  );
}
