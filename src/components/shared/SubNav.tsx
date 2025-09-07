import { NavLink } from 'react-router-dom';
import { cn } from '@/lib/utils';

interface NavItem {
  href: string;
  label: string;
}

interface SubNavProps {
  navItems: NavItem[];
}

export function SubNav({ navItems }: SubNavProps) {
  const baseClasses = "inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium text-muted-foreground ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50";
  const activeClasses = "bg-background text-foreground shadow-sm";

  return (
    <nav className="border-b mb-6">
      <div className="flex items-center gap-x-2">
        {navItems.map((item) => (
          <NavLink
            key={item.href}
            to={item.href}
            end // 'end' важен для точного совпадения роута
            className={({ isActive }) => cn(baseClasses, isActive && activeClasses)}
          >
            {item.label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}