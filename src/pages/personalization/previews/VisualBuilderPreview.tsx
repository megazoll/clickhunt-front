import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import type { WidgetVariant } from '@/api/types';

export function VisualBuilderPreview({
    variant,
    appearance
}: {
    variant?: WidgetVariant;
    appearance?: { backgroundColor: string; textColor: string; buttonColor: string; };
}) {
    if (!variant) return <div className="text-muted-foreground">Выберите вариант для предпросмотра</div>;

    const defaultAppearance = {
        backgroundColor: '#ffffff',
        textColor: '#1f2937',
        buttonColor: '#3b82f6'
    };

    const currentAppearance = appearance || defaultAppearance;

    return (
        <div
            className="p-6 rounded-lg shadow-2xl w-96 space-y-4"
            style={{
                backgroundColor: currentAppearance.backgroundColor,
                color: currentAppearance.textColor
            }}
        >
            {variant.blocks.map((block) => {
                switch(block.type) {
                    case 'header':
                        return <h3 key={block.id} className="text-2xl font-bold text-center">{block.text}</h3>;
                    case 'text':
                        return <p key={block.id} className="text-sm text-center">{block.text}</p>;
                    case 'image':
                        return <img key={block.id} src={block.url || 'https://via.placeholder.com/400x200'} alt="preview" className="rounded-md mx-auto max-w-full h-32 object-cover"/>;
                    case 'video':
                        return <iframe key={block.id} width="100%" height="180" src={block.url.replace("watch?v=", "embed/")} title="YouTube" frameBorder="0" allowFullScreen className="rounded-md"></iframe>;
                    case 'input':
                        return <Input key={block.id} type={block.inputType} placeholder={block.placeholder} className="w-full bg-white/80"/>;
                    case 'button':
                        return <Button key={block.id} style={{ backgroundColor: currentAppearance.buttonColor, color: 'white' }} className="w-full font-semibold">{block.text}</Button>;
                    default:
                        return null;
                }
            })}
        </div>
    );
}