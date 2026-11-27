import { useEffect, useState } from "react";
import { Card, Avatar, Typography, Form, Input, Button, Tabs, List, Tag, Divider, Space, message, Row, Col, Descriptions, Spin, Empty } from "antd";
import { UserOutlined, MailOutlined, PhoneOutlined, HomeOutlined, EditOutlined, SaveOutlined, HistoryOutlined, SettingOutlined, LogoutOutlined } from "@ant-design/icons";
import { fetchOrders, fetchProfile, saveProfile } from "../api";

const { Title, Text } = Typography;

const statusColor = { Delivered: "green", Shipped: "blue", Processing: "orange" };

export default function ProfilePage() {
  const [editing, setEditing] = useState(false);
  const [form] = Form.useForm();

  // ---- Profile info (database me persist, localStorage cache) ----
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("merch_user");
    return saved
      ? JSON.parse(saved)
      : { name: "Rahul Sharma", email: "rahul@example.com", phone: "+91 98765 43210", address: "Mumbai, Maharashtra" };
  });
  const [savingProfile, setSavingProfile] = useState(false);

  useEffect(() => {
    let active = true;

    fetchProfile()
      .then((profile) => {
        if (!active || !profile) return;
        setUser(profile);
        localStorage.setItem("merch_user", JSON.stringify(profile));
      })
      .catch((err) => {
        if (!active) return;
        console.error("Profile database se load nahi hua:", err);
        message.error("Profile database se load nahi hua");
      });

    return () => {
      active = false;
    };
  }, []);

  // ---- Orders (real API se) ----
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(false);

  useEffect(() => {
    setOrdersLoading(true);
    fetchOrders()
      .then(setOrders)
      .catch(() => message.error("Orders load nahi hue"))
      .finally(() => setOrdersLoading(false));
  }, []);

  const handleSave = async (values) => {
    setSavingProfile(true);
    try {
      const savedProfile = await saveProfile(values);
      setUser(savedProfile);
      localStorage.setItem("merch_user", JSON.stringify(savedProfile));
      setEditing(false);
      message.success("Profile database me save ho gaya!");
    } catch (err) {
      console.error("Profile save nahi hua:", err);
      message.error(err.response?.data?.error || "Profile save nahi hua");
    } finally {
      setSavingProfile(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("merch_user");
    message.success("Logout ho gaya!");
    // jab auth aayega to yahan token clear + navigate("/login") karna
  };

  const items = [
    {
      key: "profile",
      label: (
        <span>
          <UserOutlined /> Profile
        </span>
      ),
      children: (
        <Card>
          <Row gutter={[32, 24]} align="middle">
            <Col xs={24} md={8} style={{ textAlign: "center" }}>
              <Avatar size={120} icon={<UserOutlined />} />
              <Title level={4} style={{ marginTop: 16, marginBottom: 0 }}>
                {user.name}
              </Title>
              <Text type="secondary">{user.email}</Text>
            </Col>
            <Col xs={24} md={16}>
              {editing ? (
                <Form form={form} layout="vertical" initialValues={user} onFinish={handleSave}>
                  <Form.Item name="name" label="Full Name" rules={[{ required: true, message: "Naam daalo" }]}>
                    <Input prefix={<UserOutlined />} />
                  </Form.Item>
                  <Form.Item
                    name="email"
                    label="Email"
                    rules={[
                      { required: true, message: "Email daalo" },
                      { type: "email", message: "Valid email daalo" },
                    ]}
                  >
                    <Input prefix={<MailOutlined />} />
                  </Form.Item>
                  <Form.Item name="phone" label="Phone">
                    <Input prefix={<PhoneOutlined />} />
                  </Form.Item>
                  <Form.Item name="address" label="Address">
                    <Input prefix={<HomeOutlined />} />
                  </Form.Item>
                  <Space>
                    <Button type="primary" danger htmlType="submit" icon={<SaveOutlined />} loading={savingProfile}>
                      Save
                    </Button>
                    <Button onClick={() => setEditing(false)}>Cancel</Button>
                  </Space>
                </Form>
              ) : (
                <>
                  <Descriptions
                    column={1}
                    bordered
                    size="middle"
                    items={[
                      { key: "1", label: "Name", children: user.name },
                      { key: "2", label: "Email", children: user.email },
                      { key: "3", label: "Phone", children: user.phone },
                      { key: "4", label: "Address", children: user.address },
                    ]}
                  />
                  <Button
                    type="primary"
                    danger
                    icon={<EditOutlined />}
                    style={{ marginTop: 16 }}
                    onClick={() => setEditing(true)}
                  >
                    Edit Profile
                  </Button>
                </>
              )}
            </Col>
          </Row>
        </Card>
      ),
    },
    {
      key: "orders",
      label: (
        <span>
          <HistoryOutlined /> Orders
        </span>
      ),
      children: (
        <Card title={`Order History (${orders.length})`}>
          {ordersLoading ? (
            <div style={{ textAlign: "center", padding: 40 }}>
              <Spin size="large" />
            </div>
          ) : orders.length === 0 ? (
            <Empty description="Abhi tak koi order nahi" />
          ) : (
            <List
              dataSource={orders}
              renderItem={(order) => (
                <List.Item
                  actions={[
                    <Tag color={statusColor[order.status] || "default"} key="status">
                      {order.status}
                    </Tag>,
                  ]}
                >
                  <List.Item.Meta
                    title={order.orderId}
                    description={
                      <>
                        {order.items.map((i) => `${i.name} × ${i.qty}`).join(", ")}
                        <br />
                        <Text type="secondary">
                          {order.createdAt?.slice(0, 10)} · {order.paymentMethod?.toUpperCase()}
                        </Text>
                      </>
                    }
                  />
                  <Text strong>₹{order.total}</Text>
                </List.Item>
              )}
            />
          )}
        </Card>
      ),
    },
    {
      key: "settings",
      label: (
        <span>
          <SettingOutlined /> Settings
        </span>
      ),
      children: (
        <Card title="Account Settings">
          <Button danger icon={<LogoutOutlined />} onClick={handleLogout}>
            Logout
          </Button>
          <Divider />
          <Text type="secondary">Aur settings jald aa rahi hain.</Text>
        </Card>
      ),
    },
  ];

  return (
    <div style={{ maxWidth: 1000, margin: "0 auto", padding: "48px 24px", width: "100%" }}>
      <Tabs defaultActiveKey="profile" items={items} />
    </div>
  );
}