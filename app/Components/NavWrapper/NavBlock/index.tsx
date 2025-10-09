'use client';
import { createElement, FC, HTMLProps, ReactElement, ReactNode, useContext, useEffect, useMemo, useRef } from "react";
import { NavDataContext, NAVIGATION_ACTIONS } from "..";
import { INavData, INavPointer } from "../interfaces";

interface INavBlockProps extends HTMLProps<HTMLElement> {
    id: string;
    children: ReactElement | ReactNode;
    nav: INavPointer;
    parentID: string;
    type?: string;
}

const NavBlock: FC<INavBlockProps> = (props) => {
    const { type = 'div', parentID, nav, children, ...rest } = props;
    const { navData, setNavData } = useContext(NavDataContext);
    const ref = useRef<HTMLElement>(null);

    useEffect(() => {
        if (ref.current) {
            const navBlock: INavData = {
                id: props.id,
                pid: parentID,
                ref: ref,
                nav,
                isBlock: true,
                selected: false
            };
            setNavData(NAVIGATION_ACTIONS.ADD_NAV_BLOCK, navBlock)
            console.log('NAV BLOCK REF---> ', ref.current);
        }
    }, [ref]);

    return createElement(type, { ...rest, ref }, children);
};

export default NavBlock;