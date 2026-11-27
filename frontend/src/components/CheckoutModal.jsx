import { useState } from "react";
import {
  Modal, Form, Input, Radio, Divider, Typography, Button, Result, Space, Row, Col, Select, message,
} from "antd";
import { placeOrder } from "../api";

const { Text, Title } = Typography;

const indianStates = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Andaman and Nicobar Islands",
  "Chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi",
  "Jammu and Kashmir",
  "Ladakh",
  "Lakshadweep",
  "Puducherry",
].map((state) => ({ value: state, label: state }));

export default function CheckoutModal({ open, onClose, cart, cartTotal, onPlaceOrder }) {
  const [form] = Form.useForm();
  const [placed, setPlaced] = useState(false);
  const [orderId, setOrderId] = useState("");
  const [placing, setPlacing] = useState(false);   // ← button loading ke liye

  // ← YE FUNCTION yahan aayega
  const handlePlaceOrder = async (values) => {
    setPlacing(true);
    try {
      const order = await placeOrder({
        items: cart.map((i) => ({
          productId: i._id,   // MongoDB _id, id nahi
          name: i.name,
          price: i.price,
          qty: i.qty,
        })),
        customer: {
          name: `${values.firstName.trim()} ${values.lastName.trim()}`,
          firstName: values.firstName.trim(),
          lastName: values.lastName.trim(),
          country: values.country,
          phone: values.phone,
          address: values.address,
          apartment: values.apartment || "",
          city: values.city,
          state: values.state,
          pinCode: values.pinCode,
        },
        paymentMethod: values.payment,
      });
      setOrderId(order.orderId);   // ab real DB orderId
      setPlaced(true);
      onPlaceOrder();              // cart clear
    } catch (err) {
      message.error(err.response?.data?.error || "Order fail ho gaya");
    } finally {
      setPlacing(false);
    }
  };

  const handleClose = () => {
    setPlaced(false);
    form.resetFields();
    onClose();
  };

  return (
    <Modal
      open={open}
      onCancel={handleClose}
      footer={null}
      width={600}
      title={placed ? null : "Checkout"}
      maskClosable={false}
    >
      {placed ? (
        <Result
          status="success"
          title="Order Placed!"
          subTitle={`Order ${orderId} confirm ho gaya.`}
          extra={[
            <Button type="primary" danger key="home" onClick={handleClose}>
              Continue Shopping
            </Button>,
          ]}
        />
      ) : (
        <>
          {/* Order summary */}
          <div style={{ background: "#f5f5f5", borderRadius: 8, padding: 16, marginBottom: 16 }}>
            {cart.map((i) => (
              <div key={i._id} style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                <Text>{i.name} × {i.qty}</Text>
                <Text>₹{i.price * i.qty}</Text>
              </div>
            ))}
            <Divider style={{ margin: "8px 0" }} />
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <Title level={5} style={{ margin: 0 }}>Total</Title>
              <Title level={5} style={{ margin: 0 }}>₹{cartTotal}</Title>
            </div>
          </div>

          {/* Ye form onFinish={handlePlaceOrder} call karta hai */}
          <Form form={form} layout="vertical" onFinish={handlePlaceOrder} initialValues={{ country: "India", payment: "cod" }}>
            <Title level={5}>Delivery</Title>
            <Form.Item name="country" rules={[{ required: true, message: "Country/Region select karein" }]}>
              <Select
                placeholder="Country/Region"
                options={[{ value: "India", label: "India" }]}
              />
            </Form.Item>
            <Row gutter={12}>
              <Col span={12}>
                <Form.Item name="firstName" rules={[{ required: true, message: "First name daalein" }]}>
                  <Input placeholder="First name" />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item name="lastName" rules={[{ required: true, message: "Last name daalein" }]}>
                  <Input placeholder="Last name" />
                </Form.Item>
              </Col>
            </Row>
            <Form.Item name="address" rules={[{ required: true, message: "Address daalein" }]}>
              <Input placeholder="Address" />
            </Form.Item>
            <Form.Item name="apartment">
              <Input placeholder="Apartment, suite, etc. (optional)" />
            </Form.Item>
            <Row gutter={12}>
              <Col span={8}>
                <Form.Item name="city" rules={[{ required: true, message: "City daalein" }]}>
                  <Input placeholder="City" />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item name="state" rules={[{ required: true, message: "State select karein" }]}>
                  <Select placeholder="State" options={indianStates} showSearch />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item
                  name="pinCode"
                  rules={[
                    { required: true, message: "PIN code daalein" },
                    { pattern: /^\d{6}$/, message: "Valid 6-digit PIN code daalein" },
                  ]}
                >
                  <Input placeholder="PIN code" maxLength={6} inputMode="numeric" />
                </Form.Item>
              </Col>
            </Row>
            <Form.Item
              name="phone"
              rules={[
                { required: true, message: "Phone daalo" },
                { pattern: /^[0-9+\s-]{10,15}$/, message: "Valid phone daalo" },
              ]}
            >
              <Input placeholder="Phone" inputMode="tel" />
            </Form.Item>

            <Form.Item name="payment" label="Payment Method" rules={[{ required: true }]}>
              <Radio.Group>
                <Space direction="vertical">
                  <Radio value="cod">Cash on Delivery</Radio>
                  <Radio value="upi">UPI</Radio>
                  <Radio value="card">Credit / Debit Card</Radio>
                </Space>
              </Radio.Group>
            </Form.Item>

            {/* loading={placing} — API call ke time button spin karega */}
            <Button type="primary" danger size="large" block htmlType="submit" loading={placing}>
            Place Order — ₹{cartTotal}
            </Button>
          </Form>
        </>
      )}
    </Modal>
  );
}