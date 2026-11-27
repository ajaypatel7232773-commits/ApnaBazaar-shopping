import { Button, Typography } from "antd";
import { ArrowRightOutlined } from "@ant-design/icons";

const { Title, Paragraph } = Typography;

export default function Hero({ onShopClick }) {
  return (
    <div
      style={{
        background: "linear-gradient(135deg, #0f0f0f 0%, #2b1a1a 100%)",
        color: "#fff",
        textAlign: "center",
        padding: "60px 24px",
      }}
    >
      <Title style={{ color: "#fff", fontSize: 48 }}>
        Official <span style={{ color: "#ff4d4f" }}>Ajay</span> Merch
      </Title>
      <Paragraph style={{ color: "#bbb", fontSize: 18, maxWidth: 560, margin: "0 auto 32px" }}>
        Chess, comedy aur swag — sab kuch ek jagah. Limited edition drops, grab karo jaldi!
      </Paragraph>
      <Button
        type="primary"
        danger
        size="large"
        icon={<ArrowRightOutlined />}
        iconPosition="end"
        onClick={onShopClick}   // ← yahan wire kiya
      >
        Shop All Products
      </Button>
    </div>
  );
}