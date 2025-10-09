import { JSX, ReactElement, Ref } from "react";

export interface INavDataProvider {
    children: ReactElement;
}

export type TNavData = INavData | null;

export interface INavPointer {
    row: number;
    col: number;
}

export interface INavData {
    id: string;
    pid: string;
    ref: Ref<HTMLElement> | undefined;
    nav: INavPointer;
    selected: boolean;
    isBlock?: boolean;
    navData?: INavData[];
}

export interface IReducer {
    [key: string]: (navData: TNavData, data?: any) => TNavData;
}

export interface INavDataContext {
    navData: TNavData,
    setNavData: (action: string, data?: any) => void;
}

export interface InavDataReducer {
    action: string;
    data?: any;
};
