import { Phone, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export function CallbackPreview({ widget }: any) {
    const { settings, content, appearance } = widget;

    // Простая симуляция проверки рабочего времени
    const isWorkingHours = () => {
        const now = new Date();
        const currentHour = now.getHours();
        const startHour = parseInt(settings.workHours.start.split(':')[0], 10);
        const endHour = parseInt(settings.workHours.end.split(':')[0], 10);
        return settings.workHoursEnabled ? (currentHour >= startHour && currentHour < endHour) : true;
    };

    return (
        <div style={{ backgroundColor: appearance.backgroundColor, color: appearance.textColor }} className="p-6 rounded-lg shadow-2xl w-80 text-center">
            <h3 className="text-xl font-bold">{content.title}</h3>
            {isWorkingHours() ? (
                <>
                    <p className="text-sm mt-2">{content.text}</p>
                    <Input type="tel" placeholder="+7 (___) ___-__-__" className="w-full mt-4 p-2 rounded border bg-white/20 text-center" />
                    <Button style={{ backgroundColor: appearance.buttonColor, color: 'white' }} className="w-full mt-2 font-semibold">
                        <Send className="mr-2 h-4 w-4"/> {content.buttonText}
                    </Button>
                </>
            ) : (
                <p className="text-sm mt-4 p-3 bg-yellow-100/80 text-yellow-800 rounded-md">{settings.offHoursText}</p>
            )}
        </div>
    );
}