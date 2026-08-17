import { useState, useEffect } from "react";
import MealsList from "./component/MealsList";

const App = () => {
  const [mealsData, setMealsData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchMealsData() {
      setIsLoading(true);
      setError(null);

      try {
        const response = await fetch(
          "https://api.freeapi.app/api/v1/public/meals",
        );

        if (!response.ok) {
          throw new Error("Failed to fetch meal data.");
        }

        const data = await response.json();
        setMealsData(data?.data?.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    }

    fetchMealsData();
  }, []);

  if (isLoading && !mealsData) return <div>Loading data...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <>
      {mealsData && <MealsList mealData={mealsData[1]}/>}
    </>
  );
};
export default App;
