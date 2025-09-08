import { useState } from 'react';
import { Wheel } from 'react-custom-roulette';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import type { Widget } from '@/api/types';

export function WheelOfFortunePreview({ widget }: { widget: Partial<Widget> }) {
    const { settings, content, appearance } = widget;
    const [mustSpin, setMustSpin] = useState(false);
    const [prizeNumber, setPrizeNumber] = useState(0);

    if (!settings || settings.type !== 'wheel_of_fortune') {
        return <div>Invalid wheel settings</div>;
    }

    const wheelData = settings.options.map((opt: any) => ({
        option: opt.text,
        style: {
            backgroundColor: settings.colors[settings.options.indexOf(opt) % settings.colors.length],
            textColor: '#ffffff',
        }
    }));

    const handleSpinClick = () => {
        if (!mustSpin) {
            const newPrizeNumber = Math.floor(Math.random() * settings.options.length);
            setPrizeNumber(newPrizeNumber);
            setMustSpin(true);
        }
    };

    return (
        <div className="p-6 rounded-lg shadow-2xl w-[400px] bg-white text-slate-800 text-center">
            <h3 className="text-2xl font-bold">{content?.title}</h3>
            <p className="text-sm mt-2">{content?.text}</p>

            <div className="my-4 flex justify-center">
                <Wheel
                    mustStartSpinning={mustSpin}
                    prizeNumber={prizeNumber}
                    data={wheelData}
                    onStopSpinning={() => {
                        setMustSpin(false);
                        alert(settings.winMessage.replace('{{prize}}', wheelData[prizeNumber].option));
                    }}
                    outerBorderColor="#e2e8f0"
                    radiusLineColor="#e2e8f0"
                    radiusLineWidth={1}
                    textDistance={60}
                />
            </div>

            <Input type="email" placeholder="Введите ваш email для участия" className="w-full text-center"/>
            <Button className="w-full mt-2 font-semibold" onClick={handleSpinClick}>
                {content?.buttonText}
            </Button>
        </div>
    );
}