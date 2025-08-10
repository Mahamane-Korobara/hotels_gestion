// Barre supérieure du dashboard
export const TopBar = styled.div`
  width: 100%;
  background: #fff;
  display: flex;
  flex-direction: column;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 100;
`;

export const TopBarRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 2rem;

  @media (max-width: 768px) {
    padding: 1rem;
  }
`;

export const TopBarTitle = styled.div`
  font-weight: bold;
  font-size: 1.1rem;
  color: #23272f;
`;

export const TopBarActions = styled.div`
  display: flex;
  align-items: center;
  gap: 1.2rem;
`;

export const SearchBox = styled.div`
  display: flex;
  align-items: center;
  background: #f7f7f7;
  border-radius: 20px;
  padding: 0.2rem 1rem;
  margin-right: 1.2rem;
  border: 1px solid #ececec;
`;

export const SearchInput = styled.input`
  border: none;
  background: transparent;
  outline: none;
  font-size: 0.95rem;
  padding: 0.4rem 0.5rem;
  width: 140px;
`;

export const WelcomeSection = styled.div`
  padding: 1.2rem 2rem;
  background: #fff;
  border-bottom: 1px solid #ececec;

  @media (max-width: 768px) {
    padding: 1rem;
  }
`;

export const WelcomeTitle = styled.h2`
  font-size: 1.2rem;
  font-weight: 400;
  color: #23272f;
  margin: 0 0 0.2rem 0;
`;

export const WelcomeSubtitle = styled.p`
  font-size: 0.85rem;
  color: #888;
  margin: 0;
`;
import styled from "styled-components";

export const SidebarContainer = styled.div`
  width: 220px;
  background: #23272f;
  color: #fff;
  min-height: 100vh;
  padding: 2rem 1rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  transition: transform 0.3s ease;

  @media (max-width: 768px) {
    position: fixed;
    left: 0;
    top: 0;
    z-index: 1000;
    transform: ${props => props.isOpen ? 'translateX(0)' : 'translateX(-100%)'};
  }
`;

export const SidebarItem = styled.button`
  background: none;
  border: none;
  color: inherit;
  font-size: 1rem;
  text-align: left;
  padding: 0.7rem 0;
  cursor: pointer;
  transition: color 0.2s;
  &:hover {
    color: #f7b32b;
  }
`;

export const Overlay = styled.div`
  display: none;
  
  @media (max-width: 768px) {
    display: ${props => props.isOpen ? 'block' : 'none'};
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    z-index: 999;
  }
`;

export const LayoutContainer = styled.div`
  display: flex;
  min-height: 100vh;
  position: relative;
`;

export const MenuButton = styled.button`
  display: none;
  position: fixed;
  top: 1rem;
  left: 1rem;
  z-index: 1001;
  background: none;
  border: none;
  color: #23272f;
  font-size: 1.5rem;
  cursor: pointer;

  @media (max-width: 768px) {
    display: block;
  }
`;

export const Content = styled.div`
  flex: 1;
  background: #f5f6fa;
  min-height: 100vh;
  overflow-x: hidden;
`;