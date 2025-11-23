import { Fragment } from "react";
import { featureData } from "../lib/content";

export default function FeatureGrid() {
  return (
    <section id="features" className="section">
      <div className="section-header">
        <h2>Built for real student workflows</h2>
        <p>
          Orion adapts to the most demanding academic schedules with tooling
          that spans planning, mastering material, and reflecting on your
          growth. Every module is designed alongside students from STEM, arts,
          and professional programs.
        </p>
      </div>
      <div className="grid features">
        {featureData.map((feature) => (
          <article key={feature.title} className="card resource-card">
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "16px",
                background: "rgba(93, 110, 248, 0.12)",
                display: "grid",
                placeItems: "center",
                color: "#3c54e9",
                fontWeight: 700,
                fontSize: "1.6rem"
              }}
            >
              {feature.emoji}
            </div>
            <div>
              <h3>{feature.title}</h3>
              <p className="muted">{feature.description}</p>
            </div>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, gap: "0.6rem", display: "grid" }}>
              {feature.highlights.map((highlight) => (
                <Fragment key={highlight}>
                  <li style={{ display: "flex", gap: "0.5rem", alignItems: "flex-start" }}>
                    <span style={{ color: "#3c87ff", fontWeight: 600 }}>•</span>
                    <span>{highlight}</span>
                  </li>
                </Fragment>
              ))}
            </ul>
            <a href={feature.cta.href}>{feature.cta.label}</a>
          </article>
        ))}
      </div>
    </section>
  );
}
