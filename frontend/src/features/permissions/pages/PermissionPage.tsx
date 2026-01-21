import React from "react";
import { useTranslation } from "react-i18next";

const PermissionPage: React.FC = () => {
  const { t } = useTranslation();
  return (
    <div>
      <h2>{t("pages.permission.title")}</h2>
      <p>{t("common.noApi")}</p>
    </div>
  );
};

export default PermissionPage;
