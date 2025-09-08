import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Layers, Phone, Mail, Link, X } from 'lucide-react';

export function MultibuttonPreview({ widget }: any) {
    const { settings, appearance } = widget;
    const [isOpen, setIsOpen] = useState(false);
    const icons = { link: Link, phone: Phone, email: Mail };

    return (
        <div className="fixed bottom-5 right-5 flex flex-col items-end gap-2">
            {isOpen && (
                <div className="w-64 p-3 rounded-lg shadow-2xl bg-white space-y-2">
                    {settings.links.map((link: any) => {
                        const Icon = icons[link.type as keyof typeof icons];
                        return (
                            <Button key={link.id} variant="outline" className="w-full justify-start">
                                <Icon className="mr-2 h-4 w-4" />
                                {link.text}
                            </Button>
                        );
                    })}
                </div>
            )}
            <Button
                style={{ backgroundColor: appearance.buttonColor }}
                className="h-14 w-14 rounded-full shadow-lg"
                onClick={() => setIsOpen(!isOpen)}
            >
                {isOpen ? <X className="h-7 w-7" /> : <Layers className="h-7 w-7" />}
            </Button>
        </div>
    );
}