import { Drawer, List, Button, Typography, Empty, Space, InputNumber, Popconfirm } from "antd";
import { DeleteOutlined, MinusOutlined, PlusOutlined } from "@ant-design/icons";
import PopconfirmAtom from "./atoms/PopconfirmAtom";

const { Text, Title } = Typography;

export default function CartDrawer({ open, onClose, cart, onRemove, onIncrement, onDecrement, onCheckout }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const removeFromCart = (id) => {
    onRemove(id);
  }

  return (
    <Drawer title={`Cart (${cart.length} items)`} open={open} onClose={onClose} width={400}>
      {cart.length === 0 ? (
        <Empty description="Cart khali hai" />
      ) : (
        <>
          <List
            dataSource={cart}
            renderItem={(item) => (
              <List.Item
                actions={[
                  <PopconfirmAtom
                    title="Delete from Cart?"
                    description="Do you want to delete this item from your cart ?"
                    onConfirm={() => removeFromCart(item.id)}
                    okText="Yes"
                    cancelText="No">
                    <Button danger icon={<DeleteOutlined />} />
                </PopconfirmAtom>,
                ]}
              >
                <List.Item.Meta
                  avatar={<img src={item.image} width={56} style={{ borderRadius: 8 }} />}
                  title={item.name}
                  description={
                    <Space>
                      {/* ← Qty controls */}
                      <Button
                        size="small"
                        icon={<MinusOutlined />}
                        onClick={() => onDecrement(item.id)}
                        disabled={item.qty <= 1}
                      />
                      <Text strong style={{ minWidth: 20, textAlign: "center" }}>
                        {item.qty}
                      </Text>
                      <Button
                        size="small"
                        icon={<PlusOutlined />}
                        onClick={() => onIncrement(item.id)}
                      />
                    </Space>
                  }
                />
                <Text strong>₹{item.price * item.qty}</Text>
              </List.Item>
            )}
          />
          <div style={{ marginTop: 24, textAlign: "right" }}>
            <Title level={4}>Total: ₹{total}</Title>
            <Button type="primary" danger size="large" block onClick={onCheckout}>
              Checkout
            </Button>
          </div>
        </>
      )}
    </Drawer>
  );
}