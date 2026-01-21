import React from "react";
import styles from "./Dashboard.module.css";
import DashboardPage from "../features/dashboard/pages/dashboard-page";
import { useTranslation } from "react-i18next";

const Dashboard = () => {
  const { t } = useTranslation();
  return (
    <div className={styles.dashboard}>
      <div className={styles["dashboard-header"]}>
        <h1>{t("dashboard.title")}</h1>
      </div>
      <div className={styles["dashboard-content"]}>
        <DashboardPage />
      </div>
    </div>
  );
};

export default Dashboard;
