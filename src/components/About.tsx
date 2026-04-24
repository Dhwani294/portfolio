import { motion } from "framer-motion";
import { GraduationCap, Heart, Globe, Users, Download } from "lucide-react";

const activities = [
  { icon: Heart, text: "Volunteer & Content Writer — Khwaab Social Service Society" },
  { icon: Globe, text: "Delegate — KIIT Model United Nations 2023" },
  { icon: Users, text: "Member — Kraya & Kuber Marketing & Finance Society" },
];

const About = () => {
  return (
    <section id="about" className="py-24">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-3">
            About Me
          </h2>
          <div className="w-16 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-card border border-border rounded-xl p-8 md:p-10"
          >
            <div className="flex items-center gap-3 mb-6">
              <GraduationCap className="text-primary" size={24} />
              <div>
                <p className="font-heading font-bold text-foreground">B.Tech Computer Science Engineering</p>
                <p className="text-muted-foreground text-sm">KIIT University · 2022–2026</p>
              </div>
            </div>

            <p className="text-muted-foreground leading-relaxed mb-4">
              Dhwani Jain is a Computer Science student at KIIT University with strong expertise in data analytics, 
              machine learning, and DevOps engineering. Her work focuses on building intelligent models, automating 
              workflows, and designing scalable data systems that help organizations transform raw data into strategic insights.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Alongside her technical work, she actively participates in leadership and community initiatives.
            </p>

            <div className="space-y-3 mb-8">
              {activities.map((act, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-3 text-sm text-muted-foreground"
                >
                  <act.icon size={16} className="text-primary flex-shrink-0" />
                  {act.text}
                </motion.div>
              ))}
            </div>

            <a
              href="\Dhwani Jain Resume download.pdf"
              download
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-heading font-semibold text-sm tracking-wider hover:box-glow-strong transition-shadow"
            >
              <Download size={16} /> Download Resume
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
