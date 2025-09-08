import { Bell } from "lucide-react";
import { Button } from "../ui/button";

export function Header() {
  return (
    <>
      {/*
        Убираем статический инпут поиска. Вместо него будет кнопка,
        открывающая модальное окно ассистента.
        Логику открытия мы добавим в RootLayout.
      */}
      <div className="flex items-center gap-4 ml-auto">
        <Button variant="ghost" size="icon">
          <Bell className="h-5 w-5" />
        </Button>
      </div>
    </>
  );
}