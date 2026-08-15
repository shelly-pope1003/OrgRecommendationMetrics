import PlaceholderImage from "./PlaceholderImage";

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero-copy">
        <span className="eyebrow">Sports Photography</span>
        <h1>Capturing the Moments That Define the Game</h1>
        <p>
          SRJ Photography specializes in game-day action, team &amp; senior athlete
          portraits, and full tournament coverage — freezing the split-second plays
          your team will remember for years.
        </p>
        <div className="hero-actions">
          <a href="#portfolio" className="btn btn-primary">View Our Work</a>
          <a href="#contact" className="btn btn-outline">Book a Session</a>
        </div>
        <div className="hero-tags">
          <span>🏈 Football</span>
          <span>🏀 Basketball</span>
          <span>⚾ Baseball</span>
          <span>🏐 Volleyball</span>
          <span>🎾 Track &amp; Field</span>
        </div>
      </div>
      <div className="hero-visual">
        <PlaceholderImage label="Championship Game — Friday Night" icon="🏆" index={0} aspectRatio="5 / 4" />
      </div>
    </section>
  );
}
