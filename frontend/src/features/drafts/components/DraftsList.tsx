import React from "react";
import { useTranslation } from "react-i18next";

export type DraftItem = {
  id?: string | number;
  name?: string;
  Title?: string;
};

type Props = {
  items?: DraftItem[];
};

const DraftsList: React.FC<Props> = ({ items = [] }) => {
  const { t } = useTranslation();
  if (!items.length) return <div>{t("drafts.empty")}</div>;
  return (
    <ul>
      {items.map((it, idx) => (
        <li key={(it.id ?? idx).toString()}>{it.name || it.Title || t("common.untitled")}</li>
      ))}
    </ul>
  );
};

export default DraftsList;
