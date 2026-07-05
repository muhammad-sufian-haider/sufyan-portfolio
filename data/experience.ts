import { Experience } from "@/types";

export const experiences: Experience[] = [
  {
    id: "exp-freelance",
    role: "Freelance Data Analyst & Web Developer",
    company: "Self-Employed",
    location: "Hyderabad, Sindh, Pakistan",
    startDate: "2024-01",
    endDate: "Present",
    description:
      "Independently delivering data analysis, machine learning pipelines, and Streamlit dashboards for clients and personal projects. Building full-stack web applications using Next.js and React.",
    bullets: [
      "Built end-to-end ML pipelines (EDA → feature engineering → model training → evaluation) using Python, Pandas, and Scikit-learn.",
      "Developed interactive Streamlit dashboards with Plotly dark-themed visualizations for data storytelling and client reporting.",
      "Applied SMOTE to handle class imbalance in classification tasks, improving model recall on minority classes by up to 20%.",
      "Earned certifications from Saylani Coding Hackathon, AI Startup Hackathon (Saylani), and GCUH Python Development Competition.",
      "Won a trophy for outstanding performance in a competitive technical event, demonstrating consistent excellence.",
    ],
    techStack: ["Python", "Pandas", "NumPy", "Scikit-learn", "Streamlit", "Plotly", "Next.js", "Git"],
    type: "freelance",
  },
];
