import { Project } from "@/types";

export const projects: Project[] = [
  // ── Project 1 ───────────────────────────────────────────────────────────────
  {
    slug: "customer-churn-ml-dashboard",
    title: "Telco Sentry — Customer Churn ML Dashboard",
    summary:
      "Production-grade multi-page ML dashboard predicting customer churn with neon glassmorphic dark UI, model comparison, and live prediction intelligence.",
    description:
      "Telco Sentry is a premium, production-grade, multi-page machine learning dashboard designed to analyze subscriber behaviors, predict active churn risks, and provide actionable business intelligence. Built with a high-fidelity Neon Purple glassmorphic dark theme (backdrop-filter blur, neon cyan/pink/violet palette), it includes 6 major modules: a KPI Business Hub with a financial churn impact calculator, a Dataset Explorer & Profiler, an Interactive EDA Dashboard (univariate, bivariate, correlation heatmap, feature importance), a Model Training Factory (Logistic Regression, Decision Tree, Random Forest, SVC, KNN, GradientBoost, XGBoost — with SMOTE toggle), a Model Comparison Leaderboard with ROC & PR curves, and a Live Predictive Intelligence System with a real-time churn risk gauge showing Safe / Warning / High Risk tiers with personalized risk driver breakdowns.",
    tags: ["Machine Learning", "Classification", "Dashboard", "EDA"],
    techStack: [
      "Python", "Streamlit", "Plotly", "Scikit-learn", "XGBoost",
      "Imbalanced-Learn (SMOTE)", "Pandas", "NumPy", "Joblib",
    ],
    liveUrl: "https://customer-churn-anaylsis-prediction-ml-dashboard.streamlit.app/",
    githubUrl: "https://github.com/sufyancreatives/Customer-Churn-Analysis-Prediction-ML-Dashboard-",
    coverImage: "/projects/churn-dashboard.png",
    featured: true,
    publishedAt: "2024-11-01",
  },

  // ── Project 2 ───────────────────────────────────────────────────────────────
  {
    slug: "aesthetic-weather-analytics",
    title: "Aesthetic Weather Analytics Dashboard",
    summary:
      "A beautifully designed Streamlit weather analytics app with real-time data visualizations and an aesthetic dark-themed UI.",
    description:
      "A portfolio Streamlit application delivering real-time weather analytics through an aesthetic, dark-themed interactive interface. The app fetches live weather data and renders it through a suite of clean, visually polished Plotly visualizations — temperature trends, humidity curves, wind speed distributions, and forecast comparisons. Designed with an emphasis on UI aesthetics, the dashboard demonstrates how data-driven applications can be both analytically powerful and visually compelling, making it a strong showcase piece for data storytelling skills.",
    tags: ["Data Visualization", "Dashboard", "Weather API"],
    techStack: ["Python", "Streamlit", "Plotly", "Pandas", "Requests"],
    liveUrl: "https://asthetic-weather-analytics.streamlit.app/",
    githubUrl: "https://github.com/sufyancreatives/asthetic-weather-anylatics",
    coverImage: "/projects/weather-analytics.png",
    featured: true,
    publishedAt: "2024-09-01",
  },

  // ── Project 3 ───────────────────────────────────────────────────────────────
  {
    slug: "smart-data-analytics-app",
    title: "Smart Datasets Analytics App",
    summary:
      "Interactive dataset analysis web app — upload any CSV and instantly explore statistics, distributions, and visualizations.",
    description:
      "A simple and interactive Dataset Analysis Web App built with Python and Streamlit. It enables users to upload any CSV dataset and immediately access comprehensive data exploration tools: summary statistics, data type profiling, missing value detection, distribution histograms, correlation heatmaps, and custom chart builders. Designed to be beginner-friendly while being genuinely useful for rapid EDA, it removes the barrier of writing Pandas code for anyone who needs quick dataset insight. The app is deployed on Streamlit Cloud and requires zero setup from the user.",
    tags: ["EDA", "Data Analysis", "No-Code Analytics"],
    techStack: ["Python", "Streamlit", "Pandas", "Matplotlib", "Seaborn"],
    liveUrl: "https://smart-data-analytics-app.streamlit.app/",
    githubUrl: "https://github.com/sufyancreatives/Smart-datasets-analytics-app-",
    coverImage: "/projects/smart-analytics.png",
    featured: true,
    publishedAt: "2024-07-01",
  },
];
