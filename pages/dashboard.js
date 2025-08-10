import DashboardLayout from "@/components/DashboardLayout";
import {
  TopBar,
  TopBarRow,
  TopBarTitle,
  TopBarActions,
  SearchBox,
  SearchInput,
  WelcomeSection,
  WelcomeTitle,
  WelcomeSubtitle
} from "@/components/DashboardStyles";
import { FaBell, FaSignOutAlt, FaSearch } from "react-icons/fa";
import { FiUser } from "react-icons/fi";

function Accueil() {
  return (
    <div>
      <TopBar>
        <TopBarRow>
          <TopBarTitle>Dashboard</TopBarTitle>
          <TopBarActions>
            <SearchBox>
              <FaSearch color="#bbb" size={14} />
              <SearchInput placeholder="Recherche" />
            </SearchBox>
            <FaBell color="#23272f" size={18} style={{ cursor: 'pointer' }} />
            <FiUser color="#f7b32b" size={22} style={{ borderRadius: '50%', background: '#f7f7f7', padding: 2 }} />
            <FaSignOutAlt color="#27ae60" size={20} style={{ cursor: 'pointer' }} />
          </TopBarActions>
        </TopBarRow>
      </TopBar>
      <WelcomeSection>
        <WelcomeTitle>Bienvenue sur RED Product</WelcomeTitle>
        <WelcomeSubtitle>Lorem ipsum dolor sit amet consectetur</WelcomeSubtitle>
      </WelcomeSection>
    </div>
  );
}

function ListeHotels() {
  return <div>Liste des Hôtels</div>;
}

const contentMap = {
  dashboard: <Accueil />,
  liste_hotels: <ListeHotels />
};

export default function DashboardPage() {
  return (
    <DashboardLayout
      renderContent={(selected) => contentMap[selected] || <Accueil />}
    />
  );
}
