import ListItem, { ListItemData } from './ListItem';

interface ListProps {
  data: ListItemData[];
  onClickItemHandler: (value: any) => void;
}

export default function List({ data, onClickItemHandler }: ListProps) {
  return (
    <div className='list'>
      {data.map((listItemData) => (
        <ListItem 
          key={listItemData.value} 
          data={listItemData} 
          onClickHandler={onClickItemHandler} 
        />
      ))}
    </div>
  );
}