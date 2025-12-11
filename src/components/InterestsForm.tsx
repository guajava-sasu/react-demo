import React, { useEffect, useState } from "react";

const InterestsForm: React.FC = () => {
  const [jsondata, setJsonData] = useState<any>(null);

  const addInterest = (formData: FormData) => {
    console.log("Adding interest");

    const exist = localStorage.getItem("jsonresume_schema");

    if (exist) {
      const data = JSON.parse(exist);
      const keywordsString = formData.get("keywords") as string;
      const keywordsArray = keywordsString
        ? keywordsString.split(",").map((k) => k.trim())
        : [];

      const newInterest = {
        name: formData.get("name"),
        keywords: keywordsArray,
      };
      data.interests.push(newInterest);
      localStorage.setItem("jsonresume_schema", JSON.stringify(data));
      setJsonData(data);
      console.log("New interest added:", newInterest);
    }
  };

  useEffect(() => {
    const exist = localStorage.getItem("jsonresume_schema");
    if (exist) {
      setJsonData(JSON.parse(exist));
    }
  }, []);

  return (
    <div>
      <form className="w-full max-w-lg" action={addInterest}>
        <div className="flex flex-wrap -mx-3 mb-6">
          <div className="w-full px-3">
            <label
              className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
              htmlFor="grid-name"
            >
              Interest Name
            </label>
            <input
              className="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-200 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
              id="grid-name"
              type="text"
              placeholder="e.g. Wildlife, Technology, Sports"
              name="name"
            />
          </div>
        </div>

        <div className="flex flex-wrap -mx-3 mb-6">
          <div className="w-full px-3">
            <label
              className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
              htmlFor="grid-keywords"
            >
              Keywords
            </label>
            <input
              className="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-200 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
              id="grid-keywords"
              type="text"
              placeholder="e.g. Ferrets, Unicorns (comma separated)"
              name="keywords"
            />
            <p className="text-gray-600 text-xs italic">
              Enter keywords separated by commas
            </p>
          </div>
        </div>

        <div className="mt-10">
          <button
            className="block w-full rounded-md bg-indigo-600 px-3.5 py-2.5 text-center text-sm font-semibold text-black shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
            type="submit"
          >
            Ajouter
          </button>
        </div>
      </form>
      {/* <pre>{JSON.stringify(jsondata, null, 2)}</pre> */}
    </div>
  );
};

export default InterestsForm;
