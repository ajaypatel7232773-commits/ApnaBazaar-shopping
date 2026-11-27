import { Card, Tag, Typography, Button, message } from "antd";
import { ShoppingCartOutlined } from "@ant-design/icons";

const { Meta } = Card;
const { Text } = Typography;

export default function ProductCard({ product, onAdd }) {
  return (
    <Card
      hoverable
      className="product-card"
      cover={<img alt={product.name} src={product.image} />}
      actions={[
        <Button
          key="add"
          type="primary"
          danger
          size="large"
          icon={<ShoppingCartOutlined />}
          onClick={() => {
            onAdd(product);
            message.success(`${product.name} cart me add ho gaya`);
          }}
        >
          Add to Cart
        </Button>,
      ]}
    >
      {product.tag && (
        <Tag color={product.tag === "New" ? "green" : "volcano"} style={{ marginBottom: 8 }}>
          {product.tag}
        </Tag>
      )}
      <Meta
        title={product.name}
        description={
          <>
            <Text strong style={{ fontSize: 18 }}>
              ₹{product.price}
            </Text>
            <br />
            <Text type="secondary">{product.category}</Text>
          </>
        }
      />
    </Card>
  );
}