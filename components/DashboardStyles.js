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

export const LayoutContainer = styled.div`
  display: flex;
  min-height: 100vh;
`;

export const Content = styled.div`
  flex: 1;
  background: #f5f6fa;
  padding: 2rem;
`;