const QUOTES = [
  {
    quote: "SRJ captured the energy of our championship run better than we could have imagined. Every player got a shot they'll want to frame.",
    name: "Coach Marcus Reyes",
    role: "Head Coach, Varsity Football",
  },
  {
    quote: "Professional and completely unobtrusive during the game, but somehow still got incredible action shots of my son. We'll be booking every season.",
    name: "Dana Whitfield",
    role: "Parent",
  },
  {
    quote: "My senior photos actually helped with my recruiting profile — coaches commented on how good the shots looked.",
    name: "Jordan Lee",
    role: "Senior Athlete, Track & Field",
  },
  {
    quote: "Covered our entire tournament weekend seamlessly across four courts. Galleries were back before the awards ceremony even started.",
    name: "Priya Nandan",
    role: "Tournament Director, Regional Volleyball League",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="section section-alt">
      <div className="section-head">
        <span className="eyebrow">Testimonials</span>
        <h2>What Coaches, Parents &amp; Athletes Say</h2>
      </div>
      <div className="testimonial-grid">
        {QUOTES.map(t => (
          <blockquote key={t.name} className="testimonial-card">
            <p>&ldquo;{t.quote}&rdquo;</p>
            <footer>
              <span className="testimonial-name">{t.name}</span>
              <span className="testimonial-role">{t.role}</span>
            </footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
}
