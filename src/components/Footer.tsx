const product = [
  { label: "Features", href: "#trail" },
  { label: "Pricing", href: "#start" },
  { label: "Solutions", href: "#studio" },
];

const company = [
  { label: "Resources", href: "#start" },
  { label: "Blog", href: "#start" },
  { label: "Changelog", href: "#start" },
];

export function Footer() {
  return (
    <footer className="site-footer" aria-labelledby="footer-title">
      <div className="wrap">
        <div className="footer-top">
          <div>
            <p className="footer-mark" id="footer-title">
              EmberAI
            </p>
            <p className="footer-desc">Invoicing, on autopilot</p>
          </div>

          <div className="footer-links">
            <div>
              <h3>Product</h3>
              <ul>
                {product.map((link) => (
                  <li key={link.label}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
                <li>
                  <a href="#start">Log in</a>
                </li>
              </ul>
            </div>
            <div>
              <h3>Company</h3>
              <ul>
                {company.map((link) => (
                  <li key={link.label}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>Get paid without chasing invoices.</span>
          <span>Free to start</span>
        </div>
      </div>
    </footer>
  );
}
