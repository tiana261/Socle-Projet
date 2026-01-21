import React from "react";
import { useTranslation } from "react-i18next";

const RolePage: React.FC = () => {
  const { t } = useTranslation();
  return (
    <div>
      <h2>{t("pages.role.title")}</h2>
      <p>{t("common.noApi")}</p>
    </div>
  );
};

export default RolePage;
