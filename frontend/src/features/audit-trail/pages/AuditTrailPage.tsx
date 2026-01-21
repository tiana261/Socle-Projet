import React from "react";
import { useTranslation } from "react-i18next";

const AuditTrailPage: React.FC = () => {
  const { t } = useTranslation();
  return (
    <div>
      <h2>{t("pages.auditTrail.title")}</h2>
      <p>{t("common.noApi")}</p>
    </div>
  );
};

export default AuditTrailPage;
