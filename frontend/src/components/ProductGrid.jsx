import { useMemo, useState } from "react";
import { Row, Col, Select, Typography, Empty, Spin } from "antd";
import ProductCard from "./ProductCard";

const { Title } = Typography;

const sorts = [
  { value: "featured", label: "Featured" },
  { value: "low", label: "Price: Low to High" },
  { value: "high", label: "Price: High to Low" },
];

export default function ProductGrid({ products, category, searchQuery, onAdd, loading }) {
  const [sort, setSort] = useState("featured");

  const filtered = useMemo(() => {
    let list = category === "All" ? products : products.filter((p) => p.category === category);
    const q = searchQuery?.trim().toLowerCase();
    if (q) list = list.filter((p) => p.name.toLowerCase().includes(q));
    if (sort === "low") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "high") list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [products, category, sort, searchQuery]);

  return (
    <section
        id="products"              // ← scroll target
        style={{
            width: "100%",
            maxWidth: 1200,
            margin: "0 auto",
            padding: "48px 32px",
            alignSelf: "stretch",
            boxSizing: "border-box",
        }}
        >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <Title level={3} style={{ margin: 0 }}>
          {category === "All" ? "All Products" : category}
        </Title>
        <Select value={sort} options={sorts} onChange={setSort} style={{ width: 200 }} />
      </div>

      {loading ? (
        <div style={{ textAlign: "center", padding: 40 }}>
          <Spin size="large" />
        </div>
      ) : filtered.length === 0 ? (
        <Empty description={`"${searchQuery}" ke liye kuch nahi mila`} />
      ) : (
        <Row gutter={[24, 24]} style={{ width: "100%", rowGap: 24 }}>
          {filtered.map((p) => (
            <Col xs={24} sm={12} md={8} lg={6} key={p.id} style={{ display: "flex" }}>
              <ProductCard product={p} onAdd={onAdd} />
            </Col>
          ))}
        </Row>
      )}
    </section>
  );
}