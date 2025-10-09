/** FIRST TRY
 * 
"use client"
import { useEffect, useState, useCallback } from 'react';

export type LayoutType = 'horizontal' | 'vertical' | 'grid';

export interface TVItem {
  id: string;
  layoutId: string;
  layoutType: LayoutType;
  visible: boolean;
  action: () => void;
}

export interface GridConfig {
  [layoutId: string]: {
    columns: number;
  };
}

export interface UseTVNavigationProps {
  items: TVItem[];
  layoutOrder: string[];
  gridConfig?: GridConfig;
}

export interface UseTVNavigationResult {
  selectedId: string | null;
  isSelected: (id: string) => boolean;
}

export function useTVNavigation({
  items,
  layoutOrder,
  gridConfig = {},
}: UseTVNavigationProps): UseTVNavigationResult {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const visibleItems = items.filter(item => item.visible);
  const selectedItem = visibleItems.find(item => item.id === selectedId);

  const getLayoutItems = (layoutId: string): TVItem[] =>
    visibleItems.filter(item => item.layoutId === layoutId);

  const getLayoutIndex = (layoutId: string): number =>
    layoutOrder.findIndex(id => id === layoutId);

  const moveWithinLayout = useCallback(
    (direction: 'left' | 'right' | 'up' | 'down') => {
      if (!selectedItem) return;

      const { layoutId, layoutType } = selectedItem;
      const layoutItems = getLayoutItems(layoutId);
      const currentIndex = layoutItems.findIndex(item => item.id === selectedId);
      const columns = gridConfig[layoutId]?.columns || 1;

      let nextIndex = currentIndex;

      if (layoutType === 'horizontal') {
        if (direction === 'left') nextIndex--;
        if (direction === 'right') nextIndex++;
      } else if (layoutType === 'vertical') {
        if (direction === 'up') nextIndex--;
        if (direction === 'down') nextIndex++;
      } else if (layoutType === 'grid') {
        if (direction === 'left') nextIndex--;
        if (direction === 'right') nextIndex++;
        if (direction === 'up') nextIndex -= columns;
        if (direction === 'down') nextIndex += columns;
      }

      if (layoutItems[nextIndex]) {
        setSelectedId(layoutItems[nextIndex].id);
      } else {
        moveToAdjacentLayout(direction, currentIndex);
      }
    },
    [selectedItem, selectedId, gridConfig, layoutOrder, visibleItems]
  );

  const moveToAdjacentLayout = useCallback(
    (direction: 'left' | 'right' | 'up' | 'down', fallbackIndex: number) => {
      if (!selectedItem) return;

      const currentLayoutIndex = getLayoutIndex(selectedItem.layoutId);
      let nextLayoutIndex = currentLayoutIndex;

      const horizontalJump =
        selectedItem.layoutType === 'vertical' && (direction === 'left' || direction === 'right');
      const verticalJump =
        selectedItem.layoutType === 'horizontal' && (direction === 'up' || direction === 'down');
      const gridJump = selectedItem.layoutType === 'grid';

      if (horizontalJump || gridJump) {
        if (direction === 'left') nextLayoutIndex--;
        if (direction === 'right') nextLayoutIndex++;
      } else if (verticalJump || gridJump) {
        if (direction === 'up') nextLayoutIndex--;
        if (direction === 'down') nextLayoutIndex++;
      }

      const nextLayoutId = layoutOrder[nextLayoutIndex];
      const nextLayoutItems = getLayoutItems(nextLayoutId);

      if (nextLayoutItems.length > 0) {
        const safeIndex = Math.min(fallbackIndex, nextLayoutItems.length - 1);
        setSelectedId(nextLayoutItems[safeIndex].id);
      }
    },
    [selectedItem, layoutOrder, visibleItems]
  );

  const handleKeyDown = useCallback(
    (e: KeyboardEvent): void => {
      switch (e.key) {
        case 'ArrowLeft':
          moveWithinLayout('left');
          break;
        case 'ArrowRight':
          moveWithinLayout('right');
          break;
        case 'ArrowUp':
          moveWithinLayout('up');
          break;
        case 'ArrowDown':
          moveWithinLayout('down');
          break;
        case 'Enter':
          if (selectedItem) selectedItem.action();
          break;
      }
    },
    [moveWithinLayout, selectedItem]
  );

  useEffect(() => {
    if (!selectedId && visibleItems.length > 0) {
      setSelectedId(visibleItems[0].id);
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown, selectedId, visibleItems]);

  return {
    selectedId,
    isSelected: (id: string) => id === selectedId,
  };
}

*/