import { Gift } from 'lucide-react';

export function QuizPreview({ widget }: any) {
    const { settings, content, appearance } = widget;
    return (
        <div style={{ backgroundColor: appearance.backgroundColor, color: appearance.textColor }} className="p-6 rounded-lg shadow-2xl w-96">
            <h3 className="text-xl font-bold">{settings.question}</h3>
            <div className="space-y-2 mt-4">
                {settings.options.map((opt: any) => <button key={opt.id} className="w-full p-2 rounded border bg-white/20 text-left">{opt.text}</button>)}
            </div>
            <div className="flex items-center gap-3 mt-6 p-3 bg-green-500/20 rounded-md">
                <Gift className="h-5 w-5 text-green-700"/>
                <p className="text-sm text-green-800"><b>Ваш бонус:</b> {settings.bonus}</p>
            </div>
        </div>
    );
}