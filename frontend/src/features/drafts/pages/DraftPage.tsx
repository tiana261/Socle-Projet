import React from "react";
import { useTranslation } from "react-i18next";
import DraftsList from "../components/DraftsList";

const DraftPage: React.FC = () => {
  const { t } = useTranslation();
  return (
    <div>
      <h2>{t("pages.draft.title")}</h2>
      <p>{t("common.noApi")}</p>
      <DraftsList items={[]} />
    </div>
  );
};

export default DraftPage;
