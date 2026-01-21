import React from "react";
import { useTranslation } from "react-i18next";

const ArchivedPage: React.FC = () => {
  const { t } = useTranslation();
  return (
    <div>
      <h2>{t("pages.archived.title")}</h2>
      <p>{t("common.noApi")}</p>
    </div>
  );
};

export default ArchivedPage;
