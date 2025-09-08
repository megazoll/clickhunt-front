import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Users, Rocket, Sparkles, Settings, BotMessageSquare, LogOut, User, Activity, BellRing } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { getInitials } from '@/lib/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

// Описываем структуру элемента навигации для удобства
interface NavItem {
  to: string;
  label: string;
  icon: React.ElementType; // Позволяет передавать компонент иконки как свойство
}

// Массив с навигационными элементами. Легко расширять.
const navItems: NavItem[] = [
  { to: '/', label: 'Дашборд', icon: LayoutDashboard },
  { to: '/signals', label: 'Сигналы', icon: BellRing },
  { to: '/events', label: 'События', icon: Activity },
  { to: '/customers', label: 'Клиенты', icon: Users },
  { to: '/campaigns', label: 'Кампании', icon: Rocket },
  { to: '/personalization', label: 'Персонализация', icon: Sparkles },
  { to: '/settings', label: 'Настройки', icon: Settings },
];

export function Sidebar() {
  const navigate = useNavigate();
  const baseLinkClasses = "flex items-center w-full p-3 rounded-lg text-gray-300 hover:bg-gray-700 hover:text-white transition-colors duration-200";
  const activeLinkClasses = "bg-gray-900 text-white";

  const handleLogout = () => {
    // В реальном приложении здесь будет логика очистки токена и запрос к API
    alert('Выход из системы...');
    navigate('/'); // Перенаправляем на главную страницу после "выхода"
  };

  return (
    <aside className="hidden md:flex w-56 flex-shrink-0 flex-col bg-gray-800 text-white">
      <div className="flex items-center justify-center h-16 border-b border-gray-700">
        <BotMessageSquare className="h-8 w-8 text-primary" />
        <h1 className="ml-3 text-2xl font-bold">ClickHunt</h1>
      </div>
      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            // `end` проп важен для главной страницы, чтобы она не была активна для всех вложенных роутов
            end={item.to === '/'}
            className={({ isActive }) =>
              cn(baseLinkClasses, isActive && activeLinkClasses)
            }
          >
            <item.icon className="mr-4 h-5 w-5 flex-shrink-0" />
            <span className="flex-1">{item.label}</span>
          </NavLink>
        ))}
      </nav>
      {/* User Profile Section with Dropdown Menu */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <div className="p-4 border-t border-gray-700 hover:bg-gray-700 cursor-pointer transition-colors">
            <div className="flex items-center gap-3">
              <Avatar className="h-9 w-9">
                <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
                <AvatarFallback>{getInitials('Константин')}</AvatarFallback>
              </Avatar>
              <div className="overflow-hidden">
                <p className="text-sm font-medium text-white truncate">Константин</p>
                <p className="text-xs text-gray-400 truncate">Администратор</p>
              </div>
            </div>
          </div>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56" align="end" side="top" sideOffset={10}>
          <DropdownMenuLabel>Мой аккаунт</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={() => navigate('/settings/profile')}>
            <User className="mr-2 h-4 w-4" />
            <span>Профиль</span>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={handleLogout} className="text-red-500 focus:text-red-500 focus:bg-red-500/10">
            <LogOut className="mr-2 h-4 w-4" />
            <span>Выйти</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </aside>
  );
}