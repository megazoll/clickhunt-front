import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { GripVertical, Trash2 } from 'lucide-react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { ContentBlock } from '@/api/types';

export function ContentBlockEditor({
    block,
    onChange,
    onRemove
}: {
    block: ContentBlock;
    onChange: (field: string, value: string) => void;
    onRemove: () => void;
}) {
    const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: block.id });
    const style = { transform: CSS.Transform.toString(transform), transition };

    const renderSettings = () => {
        switch(block.type) {
            case 'header':
            case 'text':
                return <Textarea value={block.text} onChange={(e) => onChange('text', e.target.value)} placeholder={`Текст для блока "${block.type}"`}/>;
            case 'image':
                return <Input value={block.url} onChange={(e) => onChange('url', e.target.value)} placeholder="URL изображения"/>;
            case 'video':
                return <Input value={block.url} onChange={(e) => onChange('url', e.target.value)} placeholder="URL YouTube видео"/>;
            case 'button':
                return <Input value={block.text} onChange={(e) => onChange('text', e.target.value)} placeholder="Текст кнопки"/>;
            case 'input':
                return (
                    <div className="space-y-2">
                        <Input value={block.placeholder} onChange={(e) => onChange('placeholder', e.target.value)} placeholder="Placeholder"/>
                        <select value={block.inputType} onChange={(e) => onChange('inputType', e.target.value)} className="w-full p-2 border rounded">
                            <option value="text">Текст</option>
                            <option value="email">Email</option>
                        </select>
                    </div>
                );
            default: return null;
        }
    };

    return (
        <div ref={setNodeRef} style={style} className="p-3 border rounded-lg bg-white flex items-start gap-2">
            <button {...listeners} {...attributes} className="cursor-grab pt-2"><GripVertical className="h-5 w-5 text-muted-foreground"/></button>
            <div className="flex-grow space-y-2">
                <p className="font-semibold capitalize">{block.type}</p>
                {renderSettings()}
            </div>
            <Button variant="ghost" size="icon" onClick={onRemove}><Trash2 className="h-4 w-4 text-destructive"/></Button>
        </div>
    );
}