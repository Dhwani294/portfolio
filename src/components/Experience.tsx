import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    role: "Academic Trainee – M&A Consulting Intern",
    company: "KPMG India Services LLP",
    duration: "Jul – Sept 2025",
    contributions: [
      "Analyzed financial datasets for M&A advisory projects",
      "Built valuation models and analytical reports",
      "Developed dashboards in Power BI",
      "Used Python (Pandas) and SQL to process financial data",
      "Collaborated with consulting teams to interpret business performance",
    ],
    tech: ["Python", "Pandas", "SQL", "Power BI"],
  },
  {
    role: "Data Science Intern",
    company: "Moback Technologies",
    duration: "May – Jul 2025",
    contributions: [
      "Analyzed user interaction data from AR/VR applications to identify engagement patterns and usage trends",
      "Processed and analyzed datasets using Python to generate insights on product performance.",
      "Collaborated with development teams to integrate data insights into product features.",
    ],
    tech: ["Python", "Pandas", "Matplotlib", "seaborn", "Numpy"],
  },
  {
    role: "Data Analyst Intern",
    company: "Fret Board Solutions",
    duration: "Jan – Feb 2025",
    contributions: [
      "Developed machine learning pipelines for large TRP rating datasets",
      "Generated predictive audience insights",
      "Visualized model results using Power BI and Matplotlib",
    ],
    tech: ["Python", "ML", "Power BI", "Matplotlib"],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="py-24">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-3">
            Experience
          </h2>
          <div className="w-16 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-3xl mx-auto">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />

          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className={`relative mb-12 pl-16 md:pl-0 md:w-1/2 ${
                i % 2 === 0 ? "md:pr-12 md:text-right" : "md:ml-auto md:pl-12"
              }`}
            >
              {/* Dot */}
              <div
                className={`absolute top-2 w-3 h-3 rounded-full bg-primary box-glow left-[18px] md:left-auto ${
                  i % 2 === 0 ? "md:right-[-6.5px]" : "md:left-[-6.5px]"
                }`}
              />

              <div className="bg-card rounded-xl p-6 border border-border hover:border-primary/30 transition-colors duration-300">
                <div className={`flex items-center gap-2 mb-2 ${i % 2 === 0 ? "md:justify-end" : ""}`}>
                  <Briefcase size={16} className="text-primary" />
                  <span className="text-primary text-xs font-heading font-semibold tracking-wider">
                    {exp.duration}
                  </span>
                </div>
                <h3 className="font-heading text-lg font-bold text-foreground mb-1">
                  {exp.role}
                </h3>
                <p className="text-muted-foreground text-sm mb-4">{exp.company}</p>
                <ul className={`space-y-1.5 text-sm text-muted-foreground mb-4 ${i % 2 === 0 ? "md:text-right" : ""}`}>
                  {exp.contributions.map((c, j) => (
                    <li key={j} className="leading-relaxed">• {c}</li>
                  ))}
                </ul>
                <div className={`flex flex-wrap gap-2 ${i % 2 === 0 ? "md:justify-end" : ""}`}>
                  {exp.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 text-xs rounded-md bg-primary/10 text-primary font-heading font-medium"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
