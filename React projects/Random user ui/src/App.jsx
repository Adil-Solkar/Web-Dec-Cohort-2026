import { useState } from "react";
import { useEffect } from "react";
import RandomUser from "./RandomUser";

const App = () => {
  const [userData, setUserData] = useState(null);
  const [count, setCount] = useState(0)

  useEffect(() => {
    async function fetchUserData() {
      const response = await fetch(
        "https://api.freeapi.app/api/v1/public/randomusers/user/random",
      );
      if (!response.ok) {
        throw new Error("Something went wrong");
      }
      const data = await response.json();
      setUserData(data?.data);
    }
    fetchUserData();
  }, [count]);

  function fetchNewUser() {
    setCount(prevCount => prevCount + 1)
  }

  if (!userData) return <div>Loading data...</div>;
  else {
    return (
      <>
        <RandomUser userData={userData} />
        <button onClick={fetchNewUser}>New User</button>
      </>
    )
  }
};

export default App;
