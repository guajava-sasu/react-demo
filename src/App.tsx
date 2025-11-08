import { useState, useEffect } from "react";
import axios from "axios";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const [data, setData] = useState({});
  useEffect(() => {
    async function getData() {
        
      await axios
        .get(`${import.meta.env.VITE_API_URI}/gare`)
        .then((response) => {
          console.log(`${import.meta.env.VITE_API_URI}/gare`);
          console.log("response.data");
          console.log(response.data);
          setData(response.data);
        })
        .catch((error) => {
          console.error("Error fetching data:", error);
        });
    }
    getData();
  }, []);
  return (
    <div>
      <h1>Vite + React + Démo de Guajava</h1>
      <div className="card">
        {/* <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button> */}

      </div>
      <p>
       Récupération des données Opendata stockée sur MongoDB depuis l'API :
      </p>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}

export default App;
