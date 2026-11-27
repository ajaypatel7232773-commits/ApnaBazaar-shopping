import { useEffect, useState } from "react";
import { Layout, Button, message } from "antd";
import { Routes, Route, useNavigate } from "react-router-dom";
import { ArrowLeftOutlined } from "@ant-design/icons";
import HeaderNav from "./components/HeaderNav";
import Hero from "./components/Hero";
import CheckoutModal from "./components/CheckoutModal";
import ProductGrid from "./components/ProductGrid";
import CartDrawer from "./components/CartDrawer";
import FooterSec from "./components/FooterSec";
import ProfilePage from "./pages/ProfilePage";
import useCart from "./hooks/useCart"; // ← import
import { fetchProducts } from "./api";

const { Content } = Layout;

export default function App() {
  const navigate = useNavigate();
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [category, setCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [cartOpen, setCartOpen] = useState(false);
  const [productes, setProductes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    fetchProducts()
      .then((data) => {
        if (active) setProductes(data);
      })
      .catch((err) => {
        if (active) {
          console.error("Products load nahi hue:", err);
          message.error("Products load nahi hue");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const {
    cart,
    cartCount,
    cartTotal,
    addToCart,
    removeFromCart,
    incrementQty,
    decrementQty,
    clearCart,
  } = useCart();

  const menuCategoryMap = {
    home: "All",
    all: "All",
    tshirts: "T-Shirts",
    hoodies: "Hoodies",
    accessories: "Accessories",
  };

  const handlePlaceOrder = () => {
    clearCart();
    setCartOpen(false);
  };

  const handleShopClick = () => {
    setCategory("All");
    setSearchQuery("");
    navigate("/");
    setTimeout(() => {
      document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <HeaderNav
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        onMenuClick={({ key }) => {
          setCategory(menuCategoryMap[key]);
          navigate("/");
        }}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />
      <Content style={{ width: "100%", display: "block" }}>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Hero onShopClick={handleShopClick} />
                <ProductGrid
                  products={productes}
                  category={category}
                  searchQuery={searchQuery}
                  onAdd={addToCart}
                  loading={loading}
                />
              </>
            }
          />
          <Route
            path="/profile"
            element={
              <>
                <Button
                  type="text"
                  icon={<ArrowLeftOutlined />}
                  style={{ margin: "24px 0 0 24px" }}
                  onClick={() => navigate("/")}
                >
                  Back to Shop
                </Button>
                <ProfilePage />
              </>
            }
          />
        </Routes>
      </Content>
      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onRemove={removeFromCart}
        onIncrement={incrementQty}
        onDecrement={decrementQty}
        onCheckout={() => setCheckoutOpen(true)} // ← naya
      />
      <CheckoutModal
        open={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        cart={cart}
        cartTotal={cartTotal}
        onPlaceOrder={handlePlaceOrder}
      />
      <FooterSec />
    </Layout>
  );
}
