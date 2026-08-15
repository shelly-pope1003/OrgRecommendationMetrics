import { useState } from "react";
import PlaceholderImage from "./PlaceholderImage";

const CATEGORIES = ["All", "Game-Day Action", "Team Portraits", "Senior Athlete Sessions", "Tournament Coverage"];

const GALLERY = [
  { id: 1, category: "Game-Day Action", icon: "🏈", title: "Varsity Football — Homecoming Game" },
  { id: 2, category: "Team Portraits", icon: "🏀", title: "Varsity Basketball — Team Photo Day" },
  { id: 3, category: "Senior Athlete Sessions", icon: "🎽", title: "Senior Portrait — Track & Field" },
  { id: 4, category: "Tournament Coverage", icon: "🏐", title: "Regional Tournament — Volleyball Weekend" },
  { id: 5, category: "Game-Day Action", icon: "⚾", title: "Little League Championship — Final Inning" },
  { id: 6, category: "Senior Athlete Sessions", icon: "⚽", title: "Senior Portrait — Soccer" },
  { id: 7, category: "Team Portraits", icon: "🏐", title: "JV Volleyball — Full Roster" },
  { id: 8, category: "Tournament Coverage", icon: "🎾", title: "Invitational — Tennis Weekend" },
  { id: 9, category: "Game-Day Action", icon: "🏀", title: "Rivalry Night — Buzzer Beater" },
];

export default function Portfolio() {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? GALLERY : GALLERY.filter(g => g.category === active);

  return (
    <section id="portfolio" className="section">
      <div className="section-head">
        <span className="eyebrow">Portfolio</span>
        <h2>A Range of Game-Day Work</h2>
        <p className="section-sub">From sideline action to senior sessions, browse by category below.</p>
      </div>

      <div className="filter-bar">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            className={`filter-btn ${active === cat ? "active" : ""}`}
            onClick={() => setActive(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="gallery-grid">
        {filtered.map((item, i) => (
          <PlaceholderImage key={item.id} label={item.title} icon={item.icon} index={i} />
        ))}
      </div>
    </section>
  );
}
