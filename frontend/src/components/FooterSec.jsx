import { Layout, Typography, Space } from "antd";
import { InstagramOutlined, TwitterOutlined, YoutubeOutlined } from "@ant-design/icons";

const { Footer } = Layout;
const { Text, Link } = Typography;

export default function FooterSec() {
  return (
    <Footer style={{ background: "#0f0f0f", color: "#bbb", textAlign: "center" }}>
      <Space size="large" style={{ marginBottom: 12 }}>
        <Link href="#" style={{ color: "#bbb" }}>Shipping Policy</Link>
        <Link href="#" style={{ color: "#bbb" }}>Returns</Link>
        <Link href="#" style={{ color: "#bbb" }}>Contact</Link>
      </Space>
      <br />
      <Space size="large" style={{ marginBottom: 12 }}>
        <InstagramOutlined style={{ fontSize: 22 }} />
        <TwitterOutlined style={{ fontSize: 22 }} />
        <YoutubeOutlined style={{ fontSize: 22 }} />
      </Space>
      <br />
      <Text type="secondary">© 2026 Ajay Merch. All rights reserved.</Text>
    </Footer>
  );
}