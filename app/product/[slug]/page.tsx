import ProductActions from "./ProductActions";

const PRODUCTS: Record<
  string,
  { name: string; priceCad: number; image: string; description: string }
> = {
  void: {
    name: "NAQSH Void Hoodie",
    priceCad: 120,
    image: "/hoodies/void.jpg",
    description:
      "Heavyweight premium cotton. Oversized luxury streetwear fit. Designed with intention.",
  },
  shadow: {
    name: "NAQSH Shadow Hoodie",
    priceCad: 120,
    image: "/hoodies/shadow.jpg",
    description:
      "Dark aesthetic. Signature NAQSH presence. Built to leave a mark.",
  },
  ember: {
    name: "NAQSH Ember Hoodie",
    priceCad: 120,
    image: "/hoodies/ember.jpg",
    description:
      "Minimal fire tone concept. Luxury oversized fit.",
  },
};

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = await params;
  const slug = resolvedParams.slug?.toLowerCase().trim();

  const product = PRODUCTS[slug];

  if (!product) {
    return (
      <main style={{ padding: "100px", color: "white", background: "#0b0b0f", minHeight: "100vh" }}>
        <h1>Product not found</h1>
        <p>Slug received: {slug}</p>
        <p>Try: /product/void</p>
      </main>
    );
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#0b0b0f",
        color: "#ededed",
        padding: "100px 10%",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "60px",
      }}
    >
      <div>
        <img
          src={product.image}
          alt={product.name}
          style={{ width: "100%", borderRadius: "12px" }}
        />
      </div>

      <div>
        <h1 style={{ fontSize: "32px", marginBottom: "20px" }}>
          {product.name}
        </h1>

        <p style={{ marginBottom: "20px", color: "#aaa" }}>
          {product.description}
        </p>

        <ProductActions
          productName={product.name}
          priceCad={product.priceCad}
        />
      </div>
    </main>
  );
}
