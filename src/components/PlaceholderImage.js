const GRADIENTS = [
  "linear-gradient(135deg,#0f172a,#1e3a5f)",
  "linear-gradient(135deg,#1e293b,#3d2817)",
  "linear-gradient(135deg,#0c1524,#4a1e1e)",
  "linear-gradient(135deg,#141e30,#3a2a1e)",
  "linear-gradient(135deg,#101826,#2d1b3d)",
  "linear-gradient(135deg,#0d1b2a,#3a2f1e)",
];

export default function PlaceholderImage({ label, icon = "📷", index = 0, aspectRatio = "4 / 3", className = "" }) {
  const gradient = GRADIENTS[index % GRADIENTS.length];
  return (
    <div className={`placeholder-img ${className}`} style={{ background: gradient, aspectRatio }}>
      <span className="placeholder-img-icon">{icon}</span>
      {label && <span className="placeholder-img-label">{label}</span>}
    </div>
  );
}
