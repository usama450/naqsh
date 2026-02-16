import Link from "next/link";

const products = [
  {
    slug: "shadow",
    name: "NAQSH Shadow Hoodie",
    price: 120,
    image: "/hoodies/shadow.jpg",
  },
  {
    slug: "void",
    name: "NAQSH Void Hoodie",
    price: 120,
    image: "/hoodies/void.jpg",
  },
  {
    slug: "ember",
    name: "NAQSH Ember Hoodie",
    price: 120,
    image: "/hoodies/ember.jpg",
  },
  {
    slug: "origin",
    name: "NAQSH Origin Hoodie",
    price: 120,
    image: "/hoodies/origin.jpg",
  },
];

export default function ShopPage() {
  return (
    <main className="grain bg-[#0F0F10] text-[#EDEDED] min-h-screen px-6 md:px-12 py-16">
      {/* Top bar */}
      <div className="flex items-end justify-between gap-6 mb-12">
        <div>
          <h1 className="text-3xl md:text-4xl tracking-wide uppercase">Shop</h1>
          <p className="text-neutral-400 mt-2">
            Limited drop. Premium materials. Built to leave a mark.
          </p>
        </div>

        <Link
          href="/"
          className="text-sm text-neutral-300 hover:text-white underline underline-offset-4"
        >
          Back to Home
        </Link>
      </div>

      {/* Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {products.map((p) => (
          <Link key={p.slug} href={`/product/${p.slug}`} className="group">
            <div className="aspect-[4/5] overflow-hidden border border-neutral-800">
              <img
                src={p.image}
                alt={p.name}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
              />
            </div>

            <div className="mt-4 flex items-start justify-between gap-4">
              <div>
                <h3 className="tracking-wide uppercase">{p.name}</h3>
                <p className="text-neutral-400 mt-1">${p.price} CAD</p>
              </div>

              <span className="text-sm text-neutral-400 group-hover:text-white transition">
                View →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
