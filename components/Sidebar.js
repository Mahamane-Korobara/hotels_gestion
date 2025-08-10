import {
    SidebarContainer,
    SidebarItem
} from "@/components/DashboardStyles";


export default function Sidebar({ items, onSelect, selected, isOpen }) {
  return (
    <SidebarContainer isOpen={isOpen}>
      {items.map((item) => (
        <SidebarItem
          key={item.key}
          onClick={() => onSelect(item.key)}
          style={{ fontWeight: selected === item.key ? 'bold' : 'normal' }}
        >
          {item.label}
        </SidebarItem>
      ))}
    </SidebarContainer>
  );
}
