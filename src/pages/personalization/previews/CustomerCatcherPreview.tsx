import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export function CustomerCatcherPreview({ widget }: any) {
    const { settings } = widget;
    return (
        <div className="fixed bottom-5 left-5 p-3 rounded-lg shadow-lg bg-white flex items-start gap-3 w-80">
            <Avatar className="h-10 w-10 border-2 border-green-500">
                <AvatarImage src={settings.managerPhotoUrl} />
                <AvatarFallback>{settings.managerName.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
                <p className="font-semibold text-slate-800">{settings.managerName}</p>
                <div className="mt-1 p-3 bg-slate-100 rounded-lg text-sm text-slate-700">{settings.text}</div>
            </div>
        </div>
    );
}