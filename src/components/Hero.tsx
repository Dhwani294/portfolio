import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import portrait from "@/assets/DhwaniPic.jpeg";

const keywords = ["Machine Learning", "Data Analytics", "Cloud", "DevOps"];

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center relative overflow-hidden pt-20">
      {/* Subtle bg glow */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        {/* Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="flex justify-center md:order-1 order-first"
        >
          <div className="relative">
            <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-2 border-primary/30 box-glow">
              <img
                src={portrait}
                alt="Dhwani Jain"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="absolute -inset-4 rounded-full border border-primary/10 animate-pulse-glow pointer-events-none" />
          </div>
        </motion.div>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="md:order-2"
        >
          <p className="text-primary font-heading font-semibold text-sm tracking-widest uppercase mb-3">
            Computer Science Student
          </p>
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
            Hi, I'm{" "}
            <span className="text-primary text-glow">Dhwani Jain</span>
          </h1>
          <p className="font-body text-muted-foreground text-base md:text-lg leading-relaxed mb-6 max-w-lg">
            A Computer Science student and aspiring Data Analyst & AI Engineer passionate about
            transforming data into intelligent systems and meaningful insights. I work at the intersection of
            machine learning, analytics, cloud computing, and DevOps automation.
          </p>

          {/* Keywords */}
          <div className="flex flex-wrap gap-3 mb-8">
            {keywords.map((kw, i) => (
              <motion.span
                key={kw}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.15 }}
                className="px-4 py-1.5 rounded-full border border-primary/30 text-primary text-xs font-heading font-medium tracking-wider bg-primary/5"
              >
                {kw}
              </motion.span>
            ))}
          </div>

          <motion.a
            href="#experience"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#experience")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-flex items-center gap-2 px-8 py-3 rounded-lg bg-primary text-primary-foreground font-heading font-semibold text-sm tracking-wider hover:box-glow-strong transition-shadow duration-300"
          >
            Explore My Work
          </motion.a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <ChevronDown className="text-primary/50 animate-scroll-hint" size={28} />
      </motion.div>
    </section>
  );
};

export default Hero;
