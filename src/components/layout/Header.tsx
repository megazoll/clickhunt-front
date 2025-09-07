import { Bell, Search } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";

export function Header() {
  return (
    <>
      {/* Левая часть хедера: может быть поиск или название страницы */}
      <div className="relative hidden md:block">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Глобальный поиск..." className="pl-9 w-80" />
      </div>

      {/* Правая часть хедера: только уведомления */}
      <div className="flex items-center gap-4 ml-auto">
        <Button variant="ghost" size="icon">
          <Bell className="h-5 w-5" />
        </Button>
      </div>
    </>
  );
}