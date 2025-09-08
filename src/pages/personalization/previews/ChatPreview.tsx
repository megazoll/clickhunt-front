import { Send, MessageCircle } from 'lucide-react';

export function ChatPreview({ widget }: any) {
    const { settings, appearance } = widget;
    return (
        <div className="fixed bottom-5 right-5 flex flex-col items-end gap-2">
            <div style={{ backgroundColor: appearance.backgroundColor, color: appearance.textColor }} className="w-80 p-4 rounded-lg shadow-2xl">
                <p className="font-semibold">Онлайн-чат</p>
                <p className="text-sm mt-2 bg-slate-100/80 p-3 rounded-md">{settings.welcomeMessage}</p>
            </div>
            <button style={{ backgroundColor: appearance.buttonColor }} className="h-14 w-14 rounded-full flex items-center justify-center text-white shadow-lg">
                <MessageCircle className="h-7 w-7"/>
            </button>
        </div>
    );
}