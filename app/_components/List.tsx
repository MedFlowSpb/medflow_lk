'use client';

import { useEffect, useState, useRef } from 'react';
import ListItem, { ListItemData } from './ListItem';
import DropdownMenu from './DropdownMenu';

interface ListProps {
  data: ListItemData[];
  onClickItemHandler: (value: any) => void;
  onMenuAction?: (action: string, item: ListItemData, index: number) => void;
}

const employeeMenuItems = [
  { id: 'edit', label: 'Редактировать роли' },
  { id: 'delete', label: 'Удалить' }
];

const officeMenuItems = [
  { id: 'delete', label: 'Удалить' }
];

export default function List({ data, onClickItemHandler, onMenuAction }: ListProps) {
  const ITEMS_PER_PAGE = 25;
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);
  const triggerRef = useRef<HTMLDivElement | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuPosition, setMenuPosition] = useState({ top: 0, left: 0 });
  const [selectedItem, setSelectedItem] = useState<ListItemData | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number>(-1);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [currentMenuItems, setCurrentMenuItems] = useState(employeeMenuItems);

  useEffect(() => {
    setVisibleCount(ITEMS_PER_PAGE);
    itemRefs.current = [];
  }, [data]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const firstEntry = entries[0];
        if (firstEntry.isIntersecting && visibleCount < data.length) {
          setVisibleCount((prevCount) => prevCount + ITEMS_PER_PAGE);
        }
      },
      { threshold: 0.1 }
    );

    const currentTrigger = triggerRef.current;
    if (currentTrigger) {
      observer.observe(currentTrigger);
    }

    return () => {
      if (currentTrigger) {
        observer.unobserve(currentTrigger);
      }
    };
  }, [visibleCount, data.length]);

  const visibleData = data.slice(0, visibleCount);

  const setItemRef = (index: number) => (el: HTMLDivElement | null) => {
    itemRefs.current[index] = el;
  };

  const handleItemClick = (item: ListItemData, index: number, event: React.MouseEvent) => {
    const currentTarget = event.currentTarget as HTMLElement;
    const rect = currentTarget.getBoundingClientRect();
    const clickX = event.clientX;
    const clickY = event.clientY;

    if (item.details) {
      setCurrentMenuItems(employeeMenuItems);
    } else {
      setCurrentMenuItems(officeMenuItems);
    }

    const MENU_WIDTH = 180;
    const MENU_HEIGHT = 80;

    let left = clickX - MENU_WIDTH / 2;
    let top = clickY + 5;

    const spaceBelow = window.innerHeight - clickY;
    const spaceAbove = clickY;

    if (spaceBelow < MENU_HEIGHT + 15 && spaceAbove > spaceBelow) {
      top = rect.top - MENU_HEIGHT - 5;
    }

    setMenuPosition({ top, left });
    setSelectedItem(item);
    setSelectedIndex(index);
    setMenuOpen(true);
  };

  const handleMenuClose = () => {
    setMenuOpen(false);
  };

  const handleMenuAction = (action: string) => {
    if (selectedItem && onMenuAction) {
      onMenuAction(action, selectedItem, selectedIndex);
    }
    setMenuOpen(false);
  };

  return (
    <div className="list">
      {visibleData.map((listItemData, index) => (
        <div
          key={`${listItemData.value}-${index}`}
          ref={setItemRef(index)}
          onClick={(e) => handleItemClick(listItemData, index, e)}
          style={{ cursor: 'pointer' }}
        >
          <ListItem
            data={listItemData}
            onClickHandler={onClickItemHandler}
          />
        </div>
      ))}

      {visibleCount < data.length && (
        <div
          ref={triggerRef}
          style={{ height: '20px', margin: '10px 0', textAlign: 'center', color: '#888' }}
        >
          Загрузка следующих элементов...
        </div>
      )}

      <DropdownMenu
        isOpen={menuOpen}
        position={menuPosition}
        onClose={handleMenuClose}
        onAction={handleMenuAction}
        items={currentMenuItems}
      />
    </div>
  );
}