import PlaceholderImage from "./PlaceholderImage";

const STATS = [
  { value: "500+", label: "Games Shot" },
  { value: "50+", label: "Teams Served" },
  { value: "8", label: "Years Experience" },
];

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="about-visual">
        <PlaceholderImage label="SRJ Photography — On the Sideline" icon="🎥" index={2} aspectRatio="1 / 1" />
      </div>
      <div className="about-copy">
        <span className="eyebrow">About</span>
        <h2>Sideline Access, Sport-Ready Gear</h2>
        <p>
          SRJ Photography was founded to give athletes, teams, and families the kind
          of action photography that usually only shows up on TV broadcasts. With
          fast glass, sideline access, and a deep understanding of how each sport
          actually moves, every shoot is built to capture the moment before it's gone.
        </p>
        <p>
          From Friday night football to weekend tournament marathons, we know how to
          stay out of the way of the game while still coming home with the shot.
          Quick turnaround means your team gets galleries back while the season is
          still fresh.
        </p>
        <div className="stats-row">
          {STATS.map(s => (
            <div key={s.label} className="stat">
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
        <p className="about-note">
          (Figures above are illustrative placeholders — swap in real numbers before launch.)
        </p>
      </div>
    </section>
  );
}
