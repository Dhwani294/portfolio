import { motion } from "framer-motion";
import { ExternalLink, FileText } from "lucide-react";

const projects = [
  {
    title: "Skin Disease Prediction System",
    description:
      "Developed a machine learning system to classify 9 skin diseases with 99% accuracy. Built a Flask web app for real-time predictions.",
    highlights: [
      "Feature extraction using HOG",
      "Image preprocessing and dataset training",
      "Real-time predictions via image upload and webcam",
    ],
    tech: ["Python", "Scikit-learn", "OpenCV", "Flask", "Matplotlib"],
    color: "from-primary/20 to-primary/5",
    repo: "https://github.com/Dhwani294/Skin_Disease_Prediction_System",
  },
  {
    title: "Deepfake Detection System",
    description:
      "Built a deep learning system using CNN + LSTM architectures to detect manipulated videos. Applied GAN-based adversarial training and frequency-domain analysis.",
    highlights: ["CNN + LSTM models", "GAN-based adversarial training", "Frequency-domain analysis"],
    tech: ["TensorFlow", "Keras", "OpenCV", "NumPy", "Python"],
    color: "from-primary/15 to-transparent",
    repo: "https://github.com/Dhwani294/deepfake-detection",
  },
  {
    title: "CI/CD Pipeline Automation",
    description:
      "Designed and implemented CI/CD pipelines with automated testing and container deployment workflows.",
    highlights: ["Automated build and deployment", "Jenkins + Docker integration", "Reduced manual deployment overhead"],
    tech: ["Jenkins", "Docker", "Git", "Python"],
    color: "from-primary/10 to-primary/5",
    repo: "https://github.com/Dhwani294/CI-CD-Pipeline-Automation",
  },
  {
    title: "Resume Analyzer",
    description:
      "NLP-powered resume parsing and analysis tool that extracts skills, experience, and matches candidates to job descriptions.",
    highlights: ["Resume parsing", "Skill extraction", "Job matching"],
    tech: ["Python", "NLP", "Machine Learning", "Flask"],
    color: "from-accent/10 to-accent/5",
    live: "https://job-vision-suite.lovable.app/",
    repo: "https://github.com/Dhwani294/Resume_Analyser",
  },
  {
    title: "Customer Churn Detection",
    description:
      "Predictive analytics system to identify at-risk customers using classification models and feature engineering.",
    highlights: ["Feature engineering", "Model selection and evaluation", "Business KPIs"],
    tech: ["Python", "Scikit-learn", "Pandas", "Machine Learning"],
    color: "from-secondary/10 to-secondary/5",
    live: "https://predict-my-loyalty.lovable.app/",
    repo: "https://github.com/Dhwani294/Customer_Churn_Prediction_using_ML",
  },
  {
    title: "Personality Prediction from Text",
    description:
      "Text classification system that predicts MBTI personality types from written text using NLP feature extraction.",
    highlights: ["NLP feature extraction", "MBTI prediction", "Model tuning"],
    tech: ["Python", "NLP", "Machine Learning", "NLTK"],
    color: "from-primary/8 to-primary/3",
    live: "https://text-psyche-insight.lovable.app/",
  },
  {
    title: "Speech-to-Text Converter",
    description:
      "Speech-to-text application supporting multiple languages with real-time audio transcription.",
    highlights: ["Real-time transcription", "Multi-language support", "Audio preprocessing"],
    tech: ["Python", "NLP", "SpeechRecognition", "PyAudio"],
    color: "from-primary/12 to-primary/5",
    repo: "https://github.com/Dhwani294/speech-to-text-converter",
  },
  {
    title: "Sentiment Analysis System",
    description:
      "Sentiment classification pipeline for customer reviews and social media using NLP preprocessing and supervised learning.",
    highlights: ["Preprocessing", "Model training", "VADER and supervised models"],
    tech: ["Python", "NLP", "Machine Learning", "VADER"],
    color: "from-primary/6 to-primary/3",
    repo: "https://github.com/Dhwani294/Sentiment-Analysis",
  },
  {
    title: "Face Recognition System",
    description:
      "Real-time face detection and recognition using deep learning embeddings for identity verification.",
    highlights: ["Face embeddings", "Real-time detection", "Identity verification"],
    tech: ["Python", "Computer Vision", "OpenCV", "Deep Learning"],
    color: "from-primary/18 to-primary/8",
    repo: "https://github.com/Dhwani294/Face-Recognition-System",
  },
  {
    title: "Multimodal RAG for E-Commerce",
    description:
      "Multimodal retrieval-augmented generation for product discovery combining text and image embeddings.",
    highlights: ["Text + image embeddings", "RAG workflows", "Product assistance"],
    tech: ["Python", "RAG", "Generative AI", "Computer Vision"],
    color: "from-primary/9 to-transparent",
    repo: "https://github.com/Dhwani294/Multimodel_RAG-Customer_support_assistant-main",
  },
  {
    title: "Financial Analysis Agent Crew",
    description:
      "Multi-agent AI system for financial insights that analyzes market data and generates reports.",
    highlights: ["Autonomous agents", "Market analysis", "Report generation"],
    tech: ["Python", "AI Agents", "LangChain", "CrewAI"],
    color: "from-primary/14 to-primary/6",
    repo: "https://github.com/Dhwani294/Financial-Analysis-Agent-Crew",
  },
  {
    title: "Self-Correcting Data Validation Agent",
    description:
      "Intelligent agent that detects, diagnoses, and corrects data quality issues using LLM-powered reasoning.",
    highlights: ["Autonomous validation", "Error diagnosis", "Automated correction"],
    tech: ["Python", "AI Agents", "Generative AI", "Data Engineering"],
    color: "from-primary/4 to-primary/2",
    repo: "https://github.com/Dhwani294/self-correcting-data-validation-agent",
  },
  {
    title: "Rural Node",
    description: "Community-focused project for rural connectivity and services (research + prototyping).",
    highlights: ["Edge deployment", "Low-bandwidth UX", "Community dashboards"],
    tech: ["PennyLane", "HQC Models", "PyTorch Geometric", "GATv2", "Multi-modal AI"],
    color: "from-primary/3 to-transparent",
    repo: "https://github.com/Dhwani294/RuralNode",
  },
  {
    title: "Bank Statement Analyzer",
    description: "Automated bank statement parser and categorizer for personal finance insights.",
    highlights: ["PDF parsing", "Transaction categorization", "Spending reports"],
    tech: ["Python", "OCR", "Pandas"],
    color: "from-primary/7 to-primary/2",
    repo: "https://github.com/Dhwani294/Bank-Statement-Analyzer",
    live: "https://bank-statement-analyzer-dmmyz2det6mbe4blefgkqz.streamlit.app/",
  },
  {
    title: "Agentic RAG System with MCP Integration",
    description: "Agentic retrieval-augmented generation integrated with MCP for multi-step workflows.",
    highlights: ["Agent orchestration", "MCP integration", "RAG pipelines"],
    tech: ["Python", "RAG", "MCP", "Agents"],
    color: "from-primary/11 to-primary/4",
    repo: "https://github.com/Dhwani294/agentic-rag-mcp",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-24">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-3">
            Projects
          </h2>
          <div className="w-16 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="group relative bg-card border border-border rounded-xl overflow-hidden hover:border-primary/40 transition-all duration-300 hover:box-glow flex flex-col"
            >
              {/* Gradient header */}
              <div className={`h-2 bg-gradient-to-r ${project.color}`} />

              <div className="p-6 flex-1 flex flex-col">
                <h3 className="font-heading text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>

                <ul className="space-y-1.5 text-sm text-muted-foreground mb-5 flex-1">
                  {project.highlights.map((h, j) => (
                    <li key={j}>• {h}</li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 text-xs rounded-md bg-primary/10 text-primary font-heading font-medium"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-heading font-semibold hover:box-glow transition-shadow"
                    >
                      <ExternalLink size={14} /> Live Demo
                    </a>
                  )}

                  {project.repo && (
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 px-4 py-2 rounded-lg border border-primary/30 text-primary text-xs font-heading font-semibold hover:bg-primary/10 transition-colors"
                    >
                      <FileText size={14} /> GitHub
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
