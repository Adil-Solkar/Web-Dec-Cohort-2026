const IngredientsAndQuantityTable = ({data}) => {
  return (
    <table>
        <thead>
            <tr>
                <th>Ingredients</th>
                <th>Quantity</th>
            </tr>
        </thead>
        <tbody>
            {data.length ? data.map((ingredient, index) => {
                return (<tr key={index}>
                    <td>{ingredient.name}</td>
                    <td>{ingredient.amount}</td>
                </tr>)
            }) : null}
        </tbody>
    </table>
  )
}

export default IngredientsAndQuantityTable