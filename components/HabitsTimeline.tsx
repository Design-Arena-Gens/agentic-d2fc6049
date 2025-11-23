import { habits } from "../lib/content";

export default function HabitsTimeline() {
  return (
    <section id="habits" className="section">
      <div className="section-header">
        <h2>Habit loops that keep momentum</h2>
        <p>
          These rituals help Orion align with your rhythms. Adopt one or combine them
          to stay grounded throughout the semester.
        </p>
      </div>
      <div className="card timeline">
        {habits.map((habit) => (
          <div key={habit.title} className="timeline-item">
            <h4>{habit.title}</h4>
            <p className="muted">{habit.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
