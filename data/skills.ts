import { Skill } from "@/types";

export const skills: Skill[] = [
  // ── Python & Data Ecosystem ─────────────────────────────────────
  { name: "Python",      category: "backend",   proficiency: 90 },
  { name: "NumPy",       category: "backend",   proficiency: 88 },
  { name: "Pandas",      category: "backend",   proficiency: 90 },
  { name: "Matplotlib",  category: "backend",   proficiency: 85 },
  { name: "Plotly",      category: "backend",   proficiency: 82 },
  { name: "Seaborn",     category: "backend",   proficiency: 80 },

  // ── Machine Learning ───────────────────────────────────────────
  { name: "Scikit-learn",         category: "other", proficiency: 85 },
  { name: "EDA",                  category: "other", proficiency: 92 },
  { name: "Predictive Modeling",  category: "other", proficiency: 80 },
  { name: "SMOTE",                category: "other", proficiency: 78 },
  { name: "Classification",       category: "other", proficiency: 82 },
  { name: "Model Comparison",     category: "other", proficiency: 78 },

  // ── Dashboards & Frontend ──────────────────────────────────────
  { name: "Streamlit",  category: "frontend", proficiency: 88 },
  { name: "HTML",       category: "frontend", proficiency: 80 },
  { name: "CSS",        category: "frontend", proficiency: 75 },
  { name: "Next.js",    category: "frontend", proficiency: 70 },
  { name: "React",      category: "frontend", proficiency: 68 },

  // ── Tools ──────────────────────────────────────────────────────
  { name: "Git & GitHub",  category: "tools", proficiency: 82 },
  { name: "Jupyter",       category: "tools", proficiency: 90 },
  { name: "VS Code",       category: "tools", proficiency: 88 },
  { name: "Google Colab",  category: "tools", proficiency: 85 },
];
