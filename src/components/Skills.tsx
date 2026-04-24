import { motion } from "framer-motion";

const categories = [
  {
    title: "Programming Languages",
    items: ["Python", "C++", "Java"],
  },
  {
    title: "Data Science",
    items: ["Pandas", "NumPy", "Matplotlib", "Scikit-learn"],
  },
  {
    title: "DevOps Tools",
    items: ["Docker", "Kubernetes", "Jenkins", "Ansible", "Git"],
  },
  {
    title: "Cloud Platforms",
    items: ["AWS (EC2, S3, Lambda, RDS)", "BigQuery", "Google Cloud Platform", "Snowflake", "Microsoft Azure"],
  },
  {
    title: "Databases",
    items: ["MySQL", "PostgreSQL", "OracleDB", "MongoDB"],
  },
  {
    title: "Data Analysis",
    items: ["Excel", "SQL", "Tableau", "Power BI", "Seaborn", "Data Cleaning", "Exploratory Data Analysis", "Data Visualization"],
  },
  {
    title: "DL Frameworks",
    items: ["TensorFlow", "Keras", "PyTorch", "OpenCV"],
  },
  {
    title: "Gen AI Tools",
    items: ["LangChain", "Hugging Face", "OpenAI API", "RAG Pipelines", "FAISS", "FastAPI", "MCP"],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="py-24">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-3">
            Tools & Technologies
          </h2>
          <div className="w-16 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {categories.map((cat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card border border-border rounded-xl p-6 hover:border-primary/30 transition-colors duration-300"
            >
              <h3 className="font-heading text-sm font-bold text-primary tracking-wider uppercase mb-4">
                {cat.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {cat.items.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1.5 rounded-lg bg-muted text-foreground text-xs font-body hover:bg-primary/10 hover:text-primary transition-colors cursor-default"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
