const PRODUCTS = [
  {
    slug: "void",
    name: "NAQSH VOID HOODIE",
    priceCad: 120,
    image: "/hoodies/void.jpg",
    keywords: "oversized • heavyweight • premium cotton",
  },
  {
    slug: "ember",
    name: "NAQSH EMBER HOODIE",
    priceCad: 120,
    image: "/hoodies/ember.jpg",
    keywords: "street-lux • soft brushed • winter-ready",
  },
  {
    slug: "shadow",
    name: "NAQSH SHADOW HOODIE",
    priceCad: 120,
    image: "/hoodies/shadow.jpg",
    keywords: "minimal • dark-tone • everyday essential",
  },
  {
    slug: "origin",
    name: "NAQSH ORIGIN HOODIE",
    priceCad: 120,
    image: "/hoodies/origin.jpg",
    keywords: "signature drop • limited • crafted",
  },
];

export default function Home() {
  return (
    <main className="grain">
      <section className="hero">
        <div>
          <h1 className="hero-title">NAQSH</h1>
          <p className="hero-sub">
            An imprint of identity. Luxury streetwear crafted with intention.
          </p>

          <a href="#drop" className="hero-button">
            SHOP THE DROP
          </a>

          <div className="hero-note">
            Ships from Canada • Worldwide delivery available
          </div>
        </div>
      </section>

      <section id="drop" className="drop">
        <div className="drop-head">
          <h2 className="drop-title">THE DROP</h2>
          <p className="drop-sub">Four hoodies. One identity.</p>
        </div>

        <div className="grid">
          {PRODUCTS.map((p) => (
            <a key={p.slug} href={`/product/${p.slug}`} className="card">
              <div className="card-imgWrap">
                <img className="card-img" src={p.image} alt={p.name} />
              </div>

              <div className="card-body">
                <div className="card-title">{p.name}</div>
                <div className="card-keywords">{p.keywords}</div>

                <div className="card-priceRow">
                  <div className="card-price">${p.priceCad} CAD</div>
                  <div className="card-view">View</div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section id="about" className="drop">
        <div className="drop-head">
          <h2 className="drop-title">ABOUT</h2>
          <p className="drop-sub">
            NAQSH is streetwear with luxury discipline—quiet, intentional, built to leave a mark.
          </p>
        </div>
      </section>

      <section id="contact" className="drop">
        <div className="drop-head">
          <h2 className="drop-title">CONTACT</h2>
          <p className="drop-sub">DM us on Instagram or email: your@email.com</p>
        </div>
      </section>
    </main>
  );
}
