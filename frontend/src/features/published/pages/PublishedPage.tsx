import React from "react";
import { useTranslation } from "react-i18next";

const PublishedPage: React.FC = () => {
  const { t } = useTranslation();
  return (
    <div>
      <h2>{t("pages.published.title")}</h2>
      <p>{t("common.noApi")}</p>
    </div>
  );
};

export default PublishedPage;
