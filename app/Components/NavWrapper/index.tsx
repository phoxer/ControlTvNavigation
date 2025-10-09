'use client';
import { createContext, useReducer, FC } from 'react';
import { INavDataProvider, INavData, INavDataContext, InavDataReducer, IReducer, TNavData } from './interfaces';

export const NavDataContext = createContext<INavDataContext>({ navData: null, setNavData: () => {} });

export const NAVIGATION_ACTIONS: Record<string, string> = {
    ADD_NAV_BLOCK: 'ADD_NAV_BLOCK',
    ADD_NAV_ITEM: 'ADD_NAV_ITEM'
}

const navDataReducerActions: IReducer = {
    [NAVIGATION_ACTIONS.ADD_NAV_BLOCK]: (navData: TNavData, block: INavData) => {
        console.log('ADD_NAV_BLOCK', block);
        return navData;
    },
    [NAVIGATION_ACTIONS.ADD_NAV_ITEM]: (navData: TNavData, item: INavData) => {
        console.log('ADD_NAV_ITEM', item);
        return navData;
    },
}

const navDataReducer = (navData: TNavData, reducerData: InavDataReducer) => {
  return navDataReducerActions[reducerData.action](navData, reducerData.data);
};

const NavDataProvider: FC<INavDataProvider> = ({ children }) => {
    const [navData, dispatchState] = useReducer(navDataReducer, null);

    const setNavData = (action: string, data?: any) => {
        dispatchState({ action, data });
    };

    console.log('navData -->', navData);

    return (<NavDataContext value={{ navData, setNavData }}>
        {children}
    </NavDataContext>);
};

export default NavDataProvider;