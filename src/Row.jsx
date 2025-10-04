import Cell from './Cell';

const Row = ({item}) => {
    return (
        <tr>
            {Object.values(item).map((key, value) => {
                return <Cell key={value} cellData={JSON.stringify(value)}/>
            }
            )}
        </tr>
    )
}

export default Row;