import { resources } from "../lib/content";

export default function ResourceGallery() {
  return (
    <section id="resources" className="section">
      <div className="section-header">
        <h2>Templates to jumpstart your flow</h2>
        <p>
          Download structured templates that align with Orion’s methodology. They
          work offline too, so you can prep before coming back to the AI coach.
        </p>
      </div>
      <div className="grid compare">
        {resources.map((resource) => (
          <article key={resource.title} className="card resource-card">
            <h3>{resource.title}</h3>
            <p className="muted">{resource.description}</p>
            <a href={resource.link} target="_blank" rel="noreferrer">
              Open template ↗
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
