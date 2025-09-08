import { useEffect, useState } from 'react';
import { Gift, Clock } from 'lucide-react';
import { Wheel } from 'react-custom-roulette';

export function LeadGenPreview({ widget }: any) {
    const { settings, content, appearance } = widget;
    const [timeLeft, setTimeLeft] = useState(settings.timer * 60);

    useEffect(() => {
        if (settings.displayMode === 'form') {
            const timer = setInterval(() => setTimeLeft(prev => prev > 0 ? prev - 1 : 0), 1000);
            return () => clearInterval(timer);
        }
    }, [settings.timer, settings.displayMode]);

    if (settings.displayMode === 'wheel_of_fortune') {
        const wheelData = settings.wheelOptions.map((opt: any) => ({ option: opt.text }));
        return (
            <div style={{ backgroundColor: appearance.backgroundColor, color: appearance.textColor }} className="p-6 rounded-lg shadow-2xl w-96 text-center">
                <Gift className="h-10 w-10 mx-auto text-primary"/>
                <h3 className="text-2xl font-bold mt-2">{content.title}</h3>
                <p className="text-sm mt-2">{content.text}</p>
                <div className="my-4 flex justify-center">
                    <Wheel data={wheelData} mustStartSpinning={false} prizeNumber={3} outerBorderColor="#eee" radiusLineColor="#eee" />
                </div>
                <input type="email" placeholder="Введите ваш email" className="w-full mt-4 p-2 rounded border bg-white/20 text-center" />
                <button style={{ backgroundColor: appearance.buttonColor }} className="w-full mt-2 p-2 rounded text-white font-semibold">
                    {content.buttonText}
                </button>
            </div>
        );
    }

    // Default form mode with timer
    return (
        <div style={{ backgroundColor: appearance.backgroundColor, color: appearance.textColor }} className="p-6 rounded-lg shadow-2xl w-96 text-center">
            <Gift className="h-10 w-10 mx-auto text-primary"/>
            <h3 className="text-2xl font-bold mt-2">{content.title}</h3>
            <p className="text-sm mt-2">{content.text}</p>
            <div className="flex items-center justify-center gap-2 mt-4 p-2 bg-red-500/20 text-red-700 rounded-md">
                <Clock className="h-5 w-5"/>
                <p className="font-mono text-lg font-bold">
                    {Math.floor(timeLeft / 60).toString().padStart(2, '0')}:{(timeLeft % 60).toString().padStart(2, '0')}
                </p>
            </div>
            <input type="email" placeholder="Введите ваш email" className="w-full mt-4 p-2 rounded border bg-white/20 text-center" />
            <button style={{ backgroundColor: appearance.buttonColor }} className="w-full mt-2 p-2 rounded text-white font-semibold">
                {content.buttonText}
            </button>
        </div>
    );
}