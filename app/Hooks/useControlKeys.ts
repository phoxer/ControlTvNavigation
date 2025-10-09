import { useEffect, useState } from "react";


interface IUseControlKeys {
    keyEvent?: KeyboardEvent;
}

interface IUseControlKeysProps {
    active: boolean;
}

const useControlKeys = ({ active = false }: IUseControlKeysProps): IUseControlKeys => {
    const [keyEvent, setKeyEvent] = useState<KeyboardEvent>();
    
    const handleKeyDown = (e: KeyboardEvent) => {
        e.preventDefault();
        if (e.key !== keyEvent?.key) {
            setKeyEvent(e);
        }
    }

    const handleKeyUp = (e: KeyboardEvent) => {
        e.preventDefault();
        setKeyEvent(e);
    };

    useEffect(() => {
        if (active) {
            window.addEventListener('keydown', handleKeyDown);
            window.addEventListener('keyup', handleKeyUp);
            return () => {
                window.removeEventListener('keydown', handleKeyDown);
                window.removeEventListener('keyup', handleKeyUp);
            }
        }
    }, [active]);

    return { keyEvent }
};

export default useControlKeys;