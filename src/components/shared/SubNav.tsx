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
  return (
    <nav className="flex space-x-8 border-b border-gray-200">
      {navItems.map((item) => (
        <NavLink
          key={item.href}
          to={item.href}
          className={({ isActive }) =>
            cn(
              'py-4 px-1 border-b-2 font-medium text-sm',
              isActive
                ? 'border-primary text-primary'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            )
          }
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
  );
}