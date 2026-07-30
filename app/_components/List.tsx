'use client';

import { useEffect, useState, useRef } from 'react';
import ListItem, { ListItemData } from './ListItem';

interface ListProps {
  data: ListItemData[];
  onClickItemHandler: (value: any) => void;
}

export default function List({ data, onClickItemHandler }: ListProps) {
  const ITEMS_PER_PAGE = 30;
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);
  const triggerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setVisibleCount(ITEMS_PER_PAGE);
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

  return (
    <div className="list">
      {visibleData.map((listItemData, index) => (
        <ListItem 
          key={`${listItemData.value}-${index}`}
          data={listItemData} 
          onClickHandler={onClickItemHandler} 
        />
      ))}

      {visibleCount < data.length && (
        <div 
          ref={triggerRef} 
          style={{ height: '20px', margin: '10px 0', textAlign: 'center', color: '#888' }}
        >
          Загрузка следующих элементов...
        </div>
      )}
    </div>
  );
}