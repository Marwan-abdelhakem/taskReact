import { useState, useEffect } from "react";
import axios from "axios";
import NavBar from "./components/NavBar";
import Cart from "./components/Cart";
import { Route, Routes } from "react-router";
import Home from "./components/Home";
import User from "./components/User";
import Commpany from "./components/Commpany";
import AddProduct from "./components/AddProduct";
import Admin from "./components/Admin";

export default function App() {
  const [items, setItems] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [adminRefresh, setAdminRefresh] = useState(0);

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const response = await axios.get("http://localhost:3000/products");
        setItems(response.data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchItems();
  }, []);

  function handleIncrement(id) {
    setItems(items.map(item =>
      item.id === id ? { ...item, quantity: (item.quantity || 0) + 1 } : item
    ));
  }

  function handleReset() {
    setItems(items.map(item => ({ ...item, quantity: 0 })));
  }

  async function handleProductAdded() {
    try {
      const response = await axios.get("http://localhost:3000/products");
      setItems(response.data);
      setAdminRefresh(n => n + 1);
    } catch (error) {
      console.error(error);
    }
  }

  const totalCount = items.reduce((acc, item) => acc + (item.quantity || 0), 0);

  const filteredItems = selectedCategory === "All"
    ? items
    : items.filter(item => item.category === selectedCategory);

  return (
    <div className="min-h-screen bg-white">
      <NavBar totalCount={totalCount} onReset={handleReset} />
      <Routes>
        <Route path="/" element={
          <Home
            items={filteredItems}
            selectedCategory={selectedCategory}
            onFilterChange={setSelectedCategory}
            onIncrement={handleIncrement}
          />
        } />
        <Route path="/cart" element={<Cart items={items} onIncrement={handleIncrement} />} />
        <Route path="/addProduct" element={<AddProduct onProductAdded={handleProductAdded} />} />
        <Route path="/admin" element={<Admin refreshTrigger={adminRefresh} />} />
        {/* Legacy nested routes kept for compatibility */}
        <Route path="/about/user" element={<User />} />
        <Route path="/about/commpany" element={<Commpany />} />
      </Routes>
    </div>
  );
}
