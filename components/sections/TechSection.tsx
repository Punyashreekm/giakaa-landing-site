const tech = {
  "Frontend Programming Languages": [
    "CSS",
    "HTML",
    "JavaScript",
    "Angular",
    "React",
    "Vue.js",
    "Ember",
    "Meteor",
    "Next.js"
  ],
  "Backend Programming Languages": ["Node.js", "Python", "Go", "Java"],
  Mobile: ["iOS", "Android", "React Native", "Flutter"],
  "Big Data": ["Kafka", "Spark", "Hadoop"],
  "Databases / Data Storages": ["MongoDB", "PostgreSQL", "Redis"],
  "Cloud DB, Warehouses And Storage": ["Snowflake", "BigQuery", "S3"]
};

export function TechSection() {
  return (
    <section className="section-padding bg-white/60">
      <div className="container-max space-y-8">
        <div className="space-y-3">
          <p className="text-xs uppercase tracking-[0.4em] text-ink/50">
            Technology
          </p>
          <h2 className="text-3xl font-display text-ink">
            Tech Capabilities Driving Digital Transformation For Our Clients
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {Object.entries(tech).map(([category, items]) => (
            <div
              key={category}
              className="rounded-3xl border border-ink/10 bg-sand/80 p-6"
            >
              <h3 className="text-lg font-display text-ink">{category}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-ink/15 bg-white/70 px-3 py-1 text-xs text-ink/70"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
