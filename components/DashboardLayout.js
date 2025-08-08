import { useState } from "react";
import Sidebar from "./Sidebar";
import {
    LayoutContainer,
    Content
} from "@/components/DashboardStyles";

const items = [
  { key: "accueil", label: "Accueil" },
  { key: "utilisateurs", label: "Utilisateurs" },
  { key: "reservations", label: "Réservations" },
  { key: "chambres", label: "Chambres" },
];

export default function DashboardLayout({ children, renderContent }) {
  const [selected, setSelected] = useState(items[0].key);

  return (
    <LayoutContainer>
      <Sidebar items={items} onSelect={setSelected} selected={selected} />
      <Content>
        {renderContent ? renderContent(selected) : children}
      </Content>
    </LayoutContainer>
  );
}
