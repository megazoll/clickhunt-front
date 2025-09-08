import { Button } from '@/components/ui/button';

export function SimplePreview({ widget }: any) {
    const { content, appearance } = widget;
    return (
        <div style={{ backgroundColor: appearance.backgroundColor, color: appearance.textColor }} className="p-6 rounded-lg shadow-2xl w-80 text-center">
            <h3 className="text-xl font-bold">{content.title}</h3>
            <p className="text-sm mt-2">{content.text}</p>
            <Button style={{ backgroundColor: appearance.buttonColor, color: 'white' }} className="w-full mt-4 font-semibold">
                {content.buttonText}
            </Button>
        </div>
    );
}