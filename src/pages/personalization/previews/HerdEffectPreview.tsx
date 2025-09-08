import { Users } from 'lucide-react';

export function HerdEffectPreview({ widget }: any) {
    const { settings } = widget;
    const exampleText = settings.textTemplate
        .replace('{{name}}', 'Иван')
        .replace('{{city}}', 'Москвы')
        .replace('{{product}}', 'Кроссовки Nike Air');
    return (
        <div className="fixed bottom-5 left-5 p-3 rounded-lg shadow-lg bg-white flex items-center gap-3">
            <div className="p-2 bg-blue-100 rounded-full"><Users className="h-5 w-5 text-blue-600"/></div>
            <p className="text-sm text-slate-700">{exampleText}</p>
        </div>
    );
}