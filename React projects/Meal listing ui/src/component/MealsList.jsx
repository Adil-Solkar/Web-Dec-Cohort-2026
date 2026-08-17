import IngredientsAndQuantityTable from "./IngredientsAndQuantityTable";
import extractIngredients from "../utils/extractIngredients";

const MealsList = ({ mealData }) => {
    const { strMealThumb, strMeal, strYoutube, strSource, strInstructions } = mealData;
    const ingredientsData = extractIngredients(mealData);

  return (
    <div>
      <div className="img-container">
        <img src={strMealThumb} alt="" />
      </div>
      <h2>{strMeal}</h2>
      <a href={strYoutube} target="_blank">
        Youtube Link
      </a>
      <a href={strSource} target="_blank">
        Instagram Link
      </a>
      {/* table with ing and quantity */}
      <IngredientsAndQuantityTable data={ingredientsData}/>
      <p>{strInstructions}</p>
    </div>
  );
};

export default MealsList;
