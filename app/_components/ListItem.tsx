import Button from './Button';

export interface ListItemData {
  value: string | number;
  details?: string;
}

interface ListItemProps {
  data: ListItemData;
  onClickHandler?: (data: ListItemData) => void;
}

export default function ListItem({ data, onClickHandler }: ListItemProps) {
  return onClickHandler ? (
    <Button type="listItemBtn" handler={() => onClickHandler(data)}>
      <div className="listItemBtnValue">
        {data.value}
      </div>
      <div className="listItemBtnDetails">
        {data.details}
      </div>
    </Button>
  ) : (
    <div className="listItem">
      <div className="listItemValue">
        {data.value}
      </div>
      <div className="listItemDetails">
        {data.details}
      </div>
    </div>
  );
}