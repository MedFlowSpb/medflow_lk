import ListItem from './ListItem';

export default function List({ data, onClickItemHandler }) {
    return (
        <div className='list'>
            {data.map((listItemData) =>
                <ListItem key={listItemData.value} data={listItemData} onClickHandler={onClickItemHandler} />
            )}
        </div>
    );
}