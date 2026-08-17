function extractIngredients(mealsData) {
  const ingredientsAndQuantity = [];

  for (let i = 1; i <= 20; i++) {
    const ingredientKey = "strIngredient" + i;
    const ingredientQuantityKey = "strMeasure" + i;
    const ingredientName = mealsData[ingredientKey];
    const ingredientQuantity = mealsData[ingredientQuantityKey];

    if (ingredientName && ingredientQuantity.trim() !== "") {
      ingredientsAndQuantity.push({
        name: ingredientName.trim(),
        amount: ingredientQuantity ? ingredientQuantity.trim() : "",
      });
    }
  }
  return ingredientsAndQuantity;
}

export default extractIngredients;
