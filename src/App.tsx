import { useState, useEffect } from "react";
import axios from "axios";
// import reactLogo from "./assets/react.svg";
// import viteLogo from "/vite.svg";
// https://dev.to/sudhanshudevelopers/how-to-use-json-files-in-react-js-42ad 
import "./App.css";
import WorkForm from "./components/WorkForm";
import BasicsForm from "./components/BasicsForm";
import VolunteerForm from "./components/VolunteerForm";
import EducationForm from "./components/EducationForm";
import AwardsForm from "./components/AwardsForm";
import CertificatesForm from "./components/CertificatesForm";
import PublicationsForm from "./components/PublicationsForm";
import SkillsForm from "./components/SkillsForm";
import LanguagesForm from "./components/LanguagesForm";
import InterestsForm from "./components/InterestsForm";
import ReferencesForm from "./components/ReferencesForm";
import ProjectsForm from "./components/ProjectsForm";
import HookForm from "./components/HookForm";

function App() {
  const [count, setCount] = useState(0);
  const [data, setData] = useState({});
  const [jsondata, setJsonData] = useState(null);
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

    fetch("/schema.json")
      .then((response) => response.json())
      .then((data) => {
        var exist = localStorage.getItem("jsonresume_schema");

        if (!exist) {
          localStorage.setItem("jsonresume_schema", JSON.stringify(data));
          console.log("jsonresume_schema does not exist in localStorage");
        }

        data.basics.test = "ça marche !";
        setJsonData(data.basics);
      })
      .catch((error) => console.error("Error fetching data:", error));
  }, []);
  return (
    <div>
      <h1>Vite + React + Démo de Guajava</h1>
      <div className="card">
        {/* <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button> */}
        <h2 className="text-2xl text-center font-bold mt-8 mb-4">Test</h2>
        <HookForm />
        <h2 className="text-2xl font-bold mt-8 mb-4">Informations de base</h2>
        <BasicsForm />

        <h2 className="text-2xl font-bold mt-8 mb-4">
          Expérience professionnelle
        </h2>
        <WorkForm />

        <h2 className="text-2xl font-bold mt-8 mb-4">Bénévolat</h2>
        <VolunteerForm />

        <h2 className="text-2xl font-bold mt-8 mb-4">Formation</h2>
        <EducationForm />

        <h2 className="text-2xl font-bold mt-8 mb-4">Prix et récompenses</h2>
        <AwardsForm />

        <h2 className="text-2xl font-bold mt-8 mb-4">Certifications</h2>
        <CertificatesForm />

        <h2 className="text-2xl font-bold mt-8 mb-4">Publications</h2>
        <PublicationsForm />

        <h2 className="text-2xl font-bold mt-8 mb-4">Compétences</h2>
        <SkillsForm />

        <h2 className="text-2xl font-bold mt-8 mb-4">Langues</h2>
        <LanguagesForm />

        <h2 className="text-2xl font-bold mt-8 mb-4">Centres d'intérêt</h2>
        <InterestsForm />

        <h2 className="text-2xl font-bold mt-8 mb-4">Références</h2>
        <ReferencesForm />

        <h2 className="text-2xl font-bold mt-8 mb-4">Projets</h2>
        <ProjectsForm />
      </div>
      <p>
        Récupération des données Opendata stockée sur MongoDB depuis l'API :
      </p>
    </div>
  );
}

export default App;
