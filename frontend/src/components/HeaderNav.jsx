import { Layout, Menu, Badge, Input, Avatar, Space } from "antd";
import { ShoppingCartOutlined, UserOutlined, SearchOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

const { Header } = Layout;
const { Search } = Input;

export default function HeaderNav({
  cartCount,
  onOpenCart,
  onMenuClick,      // ← naya prop
  searchQuery,      // ← naya prop
  onSearchChange,   // ← naya prop
}) {
    const navigate = useNavigate();
  const menuItems = [
    { key: "home", label: "Home" },
    { key: "all", label: "All Products" },
    { key: "tshirts", label: "T-Shirts" },
    { key: "hoodies", label: "Hoodies" },
    { key: "accessories", label: "Accessories" },
  ];

  return (
    <Header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 100,
        display: "flex",
        alignItems: "center",
        gap: 24,
        background: "#0f0f0f",
        padding: "0 32px",
      }}
    >
      <div style={{ color: "#fff", fontSize: 22, fontWeight: 800, letterSpacing: 1 }}>
        AJAY<span style={{ color: "#ff4d4f" }}>MERCH</span>
      </div>

      <Menu
        theme="dark"
        mode="horizontal"
        items={menuItems}
        onClick={onMenuClick}   // ← yahan wire kiya
        style={{ flex: 1, minWidth: 0, background: "transparent" }}
      />

      <Space size="middle">
        <Input
          placeholder="Search merch..."
          allowClear
          prefix={<SearchOutlined />}
          value={searchQuery}                        // ← controlled
          onChange={(e) => onSearchChange(e.target.value)}  // ← har keystroke pe update
          style={{ width: 220 }}
        />
       <Badge count={cartCount} size="small">
        <ShoppingCartOutlined
            style={{ fontSize: 22, color: "#fff", cursor: "pointer" }}
            onClick={onOpenCart}
        />
        </Badge>
         <Avatar
            icon={<UserOutlined />}
            style={{ cursor: "pointer" }}
            onClick={() => navigate("/profile")}
        />
      </Space>
    </Header>
  );
}