import DashboardLayout from "@/components/DashboardLayout";

function Accueil() {
  return <div>Bienvenue sur le tableau de bord !</div>;
}
function Utilisateurs() {
  return <div>Gestion des utilisateurs</div>;
}
function Reservations() {
  return <div>Gestion des réservations</div>;
}
function Chambres() {
  return <div>Gestion des chambres</div>;
}

const contentMap = {
  accueil: <Accueil />,
  utilisateurs: <Utilisateurs />,
  reservations: <Reservations />,
  chambres: <Chambres />,
};

export default function DashboardPage() {
  return (
    <DashboardLayout
      renderContent={(selected) => contentMap[selected] || <Accueil />}
    />
  );
}
