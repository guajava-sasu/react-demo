import React, { useEffect, useState } from "react";
// import jsondata as "../data/jsonresume_schema.json"

interface WorkEntry{
  companyName: string;
  position: string;
  url: string;
  startDate: string;
  endDate: string;
  summary: string;
  highlights: string[];
}

const WorkForm: React.FC = () => {
  const [jsondata, setJsonData] = useState<any>(null);
  const [workEntries, setWorkEntries] = useState<number>(0);
  const [workForm, setWorkForm] = useState<WorkEntry>({
     companyName: "string", 
  position: "string",
  url: "string",
  startDate: "2025-12-01",
  endDate: "2025-12-11",
  summary: "string",
  highlights: ["string", "strong"]
  });
  const addCompany = (formData: FormData) => {
    console.log("formData");
    console.log(formData.get("companyName"));
    console.log("on ajoute une company");
console.log("-------------------------", workForm);
    var exist = localStorage.getItem("jsonresume_schema");

    if (exist) {
      const data = JSON.parse(exist);
      const newCompany = {
        name: formData.get("companyName"),
        position: formData.get("position"),
        url: formData.get("url"),
        startDate: formData.get("startDate"),
        endDate: formData.get("endDate"),
        summary: formData.get("summary"),
        highlights: [formData.get("highlights")],
      };
       data.work.push(workForm);
      // localStorage.setItem("jsonresume_schema", JSON.stringify(data));
      // setJsonData(data);
      // setWorkEntries(data.work.length);
      // console.log("New company added:");
      // console.log(newCompany);
    }
  };

  useEffect(() => {
    var exist = localStorage.getItem("jsonresume_schema");

    if (exist) {
      const data = JSON.parse(exist);
      setJsonData(data);
    }
  }, []);
  return (
    <div>
      <form className="w-full max-w-lg" action={addCompany}>
        <h3 className="text-lg font-bold mb-4">Works {workEntries}</h3>
        <div className="flex flex-wrap -mx-3 mb-6">
          <div className="w-full px-3">
            <label
              className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
              htmlFor="grid-company-name"
            >
              Company name
            </label>
            <input
              className="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-200 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
              id="grid-company-name"
              type="text"
              placeholder="Enter company name"
              name="companyName"
    
            />
          </div>
        </div>

        <div className="flex flex-wrap -mx-3 mb-6">
          <div className="w-full px-3">
            <label
              className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
              htmlFor="grid-position"
            >
              Position
            </label>
            <input
              className="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-200 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
              id="grid-position"
              type="text"
              placeholder="Enter position"
              name="position"
              value={workForm.position}
            />
          </div>
        </div>

        <div className="flex flex-wrap -mx-3 mb-6">
          <div className="w-full px-3">
            <label
              className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
              htmlFor="grid-url"
            >
              URL
            </label>
            <input
              className="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-200 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
              id="grid-url"
              type="text"
              placeholder="Enter URL"
              name="url"
              value={workForm.url}
            />
          </div>
        </div>

        <div className="flex flex-wrap -mx-3 mb-6">
          <div className="w-full px-3">
            <label
              className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
              htmlFor="grid-start-date"
            >
              Start date
            </label>
            <input
              className="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-200 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
              id="grid-start-date"
              type="date"
              placeholder="Enter start date"
              name="startDate"
              value={workForm.startDate}
            />
          </div>
        </div>

        <div className="flex flex-wrap -mx-3 mb-6">
          <div className="w-full px-3">
            <label
              className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
              htmlFor="grid-end-date"
            >
              End date
            </label>
            <input
              className="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-200 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
              id="grid-end-date"
              type="date"
              placeholder="Enter end date"
              name="endDate"
              value={workForm.endDate}
            />
          </div>
        </div>

        <div className="flex flex-wrap -mx-3 mb-6">
          <div className="w-full px-3">
            <label
              className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
              htmlFor="grid-summary"
            >
              Summary
            </label>
            <textarea
              className="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-200 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
              id="grid-summary"
              placeholder="Enter summary"
              name="summary"
              value={workForm.summary}
            ></textarea>
          </div>
        </div>

        <div className="flex flex-wrap -mx-3 mb-6">
          <div className="w-full px-3">
            <label
              className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
              htmlFor="grid-highlights"
            >
              highlights
            </label>
            <input
              className="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-200 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
              id="grid-highlights"
              type="text"
              placeholder="Enter highlights"
              name="highlights"
              value={workForm.highlights.join(", ")}
            />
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

export default WorkForm;
