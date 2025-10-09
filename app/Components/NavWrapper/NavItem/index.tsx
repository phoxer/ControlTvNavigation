'use client';
import { createElement, FC, HTMLProps, ReactElement, ReactNode, useContext, useEffect, useMemo, useRef } from "react";
import { NavDataContext } from "..";
import { INavPointer } from "../interfaces";

interface INavItemProps extends HTMLProps<HTMLElement> {
    id: string;
    parentID: string;
    children: ReactElement | ReactNode;
    nav: INavPointer;
    type?: string;
}

const NavItem: FC<INavItemProps> = (props) => {
    const { parentID, type = 'div', nav, children, ...rest } = props;
    const { navData, setNavData } = useContext(NavDataContext);
    const ref = useRef<HTMLElement>(null);

    useEffect(() => {
        if (ref.current) {
            console.log('NAV ITEM REF---> ', ref.current);
        };
    }, [ref]);

    return createElement(type, { ...rest, ref }, children );
};

export default NavItem;