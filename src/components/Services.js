const PACKAGES = [
  {
    name: "Single Game Coverage",
    price: "$150",
    unit: "per game",
    blurb: "Action shots for one game — ideal for a single milestone matchup.",
    features: ["1-2 hours of sideline coverage", "75+ edited digital images", "Online gallery delivery in 3-5 days"],
  },
  {
    name: "Team Package",
    price: "$450",
    unit: "per team",
    blurb: "Full roster coverage plus individual player and group shots.",
    features: ["Individual portraits for every athlete", "One full team group shot", "Digital gallery for the whole team", "Optional printed team cards"],
    featured: true,
  },
  {
    name: "Senior Athlete Session",
    price: "$275",
    unit: "per session",
    blurb: "A 1-hour individual shoot in uniform/gear, on location or at the field.",
    features: ["1-hour session, sport-specific location", "30+ edited digital images", "Recruiting-ready print & digital options"],
  },
  {
    name: "Tournament / Event Coverage",
    price: "$95",
    unit: "per hour",
    blurb: "Full-day, multi-team coverage for tournaments and league events.",
    features: ["Multi-team, multi-game coverage", "Rapid-turnaround highlight gallery", "Volume discounts for full-day bookings"],
  },
];

const ADDONS = [
  "Digital download package (full-resolution, all images)",
  "Printed package (prints, posters, team cards)",
  "Rush / next-day editing",
];

export default function Services() {
  return (
    <section id="services" className="section section-alt">
      <div className="section-head">
        <span className="eyebrow">Services &amp; Pricing</span>
        <h2>Packages Built Around Game Day</h2>
        <p className="section-sub">Pricing shown is a starting point — every quote is tailored to your team, sport, and event.</p>
      </div>

      <div className="pricing-grid">
        {PACKAGES.map(pkg => (
          <div key={pkg.name} className={`pricing-card ${pkg.featured ? "featured" : ""}`}>
            {pkg.featured && <span className="pricing-badge">Most Popular</span>}
            <h3>{pkg.name}</h3>
            <div className="pricing-price">
              <span className="price-amount">{pkg.price}</span>
              <span className="price-unit">{pkg.unit}</span>
            </div>
            <p className="pricing-blurb">{pkg.blurb}</p>
            <ul className="pricing-features">
              {pkg.features.map(f => <li key={f}>{f}</li>)}
            </ul>
            <a href="#contact" className={`btn ${pkg.featured ? "btn-accent" : "btn-outline"} pricing-cta`}>
              Book This Package
            </a>
          </div>
        ))}
      </div>

      <div className="addons">
        <h3>Add-Ons</h3>
        <ul>
          {ADDONS.map(a => <li key={a}>{a}</li>)}
        </ul>
      </div>
    </section>
  );
}
