import React from "react";
import { useTranslation } from "react-i18next";

const RolePermissionPage: React.FC = () => {
  const { t } = useTranslation();
  return (
    <div>
      <h2>{t("pages.rolePermission.title")}</h2>
      <p>{t("common.noApi")}</p>
    </div>
  );
};

export default RolePermissionPage;
