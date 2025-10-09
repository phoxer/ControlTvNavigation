/** SECOND TRY
 * 
import { FC, Ref, RefObject, useCallback, useEffect, useRef, useState } from "react";

interface INavegableItem {
    id: string;
    ref: HTMLElement;
    navigationPointer: INavigationPointer;
    items: INavegableItem[];
};
 
interface INavigationPointer {
    row: number;
    col: number;
}

interface IUseControlNavigationReturn {
    mainPage: Ref<HTMLElement> | undefined;
    keyEvent?: KeyboardEvent;
};

const createNvPoint = (str: string | undefined): INavigationPointer => {
    if (str) {
        const nvPnt = str.split('-');
        return { row: parseInt(nvPnt[0]), col: parseInt(nvPnt[1]) }
    }
    return { row: 0, col: 0 }
}

const useControlNavigation = (): IUseControlNavigationReturn => {
    const mainPage = useRef<HTMLElement>(null);
    const [selectedModule, setSelectedModule] = useState<INavegableItem>();
    const [selectedItem, setSelectedItem] = useState<INavegableItem>();
    const [navigationData, setNavigationData] = useState<INavegableItem>();
    const [navigationPointer, setNavigationPointer] = useState<INavigationPointer>({ row: 0, col: 0 })
    const [keyEvent, setKeyEvent] = useState<KeyboardEvent>();

    const handleKeyDown = (e: KeyboardEvent) => {
        const { key, code, repeat } = e;

        console.log('handleKeyDown', e);
        e.preventDefault();
        setKeyEvent(e);
    }

    const handleKeyUp = (e: KeyboardEvent) => {
        const { key, code } = e;
        console.log('handleKeyDown', key, code);
        e.preventDefault();
        setKeyEvent(e);
    };

    const updateNavigationItems = (node: HTMLElement): INavegableItem[] => {
        const nodeList: NodeListOf<HTMLElement> = node.querySelectorAll('[data-nv]');
        console.log('updateNavigationItems -->', [...nodeList]);
        return []
    };

    const buildNavigationData = () => {
        if (mainPage && mainPage.current) {
            const mainNavigationItem: INavegableItem = {
                id: `nvModule`,
                ref: mainPage.current,
                navigationPointer: { row: 0, col: 0 },
                items: []
            };
            const nodeList: NodeListOf<HTMLElement> = mainPage.current.querySelectorAll('[data-nvm]');
            mainNavigationItem.items = [...nodeList].map((node)=> {
                const { dataset } = node;
                
                node.id = `nvModule${dataset.nvm}`;
                console.log('NAVEGABLE ITEM', node);
                return {
                    id: `nvModule${dataset.nvm}`,
                    ref: node,
                    navigationPointer: createNvPoint(dataset.nvm),
                    items: updateNavigationItems(node)
                };
            });
            setNavigationData(mainNavigationItem);
        }
    };

    console.log('navigationData --->', navigationData);
    console.log('selectedModule ------>', selectedModule);

    useEffect(() => {
        const { current } = mainPage;
        console.log('MAIN PAGE', mainPage.current);
        if (mainPage && mainPage.current) {
            buildNavigationData();
            window.addEventListener('keydown', handleKeyDown);
            window.addEventListener('keyup', handleKeyUp);
            return () => {
                window.removeEventListener('keydown', handleKeyDown);
                window.removeEventListener('keyup', handleKeyUp);
            }
        }
    }, [mainPage?.current]);

    return  { mainPage, keyEvent };
}

export default useControlNavigation;
*/