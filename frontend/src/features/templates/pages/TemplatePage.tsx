import React from "react";
import { useTranslation } from "react-i18next";

const TemplatePage: React.FC = () => {
  const { t } = useTranslation();
  return (
    <div>
      <h2>{t("pages.template.title")}</h2>
      <p>{t("common.noApi")}</p>
    </div>
  );
};

export default TemplatePage;
