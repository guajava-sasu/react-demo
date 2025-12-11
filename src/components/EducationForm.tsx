import React, { useEffect, useState } from "react";

const EducationForm: React.FC = () => {
  const [jsondata, setJsonData] = useState<any>(null);

  const addEducation = (formData: FormData) => {
    console.log("Adding education");

    const exist = localStorage.getItem("jsonresume_schema");

    if (exist) {
      const data = JSON.parse(exist);
      const newEducation = {
        institution: formData.get("institution"),
        url: formData.get("url"),
        area: formData.get("area"),
        studyType: formData.get("studyType"),
        startDate: formData.get("startDate"),
        endDate: formData.get("endDate"),
        score: formData.get("score"),
        courses: [formData.get("courses")],
      };
      data.education.push(newEducation);
      localStorage.setItem("jsonresume_schema", JSON.stringify(data));
      setJsonData(data);
      console.log("New education added:", newEducation);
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
      <form className="w-full max-w-lg" action={addEducation}>
        <div className="flex flex-wrap -mx-3 mb-6">
          <div className="w-full px-3">
            <label
              className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
              htmlFor="grid-institution"
            >
              Institution
            </label>
            <input
              className="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-200 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
              id="grid-institution"
              type="text"
              placeholder="Enter institution name"
              name="institution"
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
              type="url"
              placeholder="Enter institution URL"
              name="url"
            />
          </div>
        </div>

        <div className="flex flex-wrap -mx-3 mb-6">
          <div className="w-full md:w-1/2 px-3 mb-6 md:mb-0">
            <label
              className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
              htmlFor="grid-area"
            >
              Area
            </label>
            <input
              className="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-200 rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
              id="grid-area"
              type="text"
              placeholder="e.g. Computer Science"
              name="area"
            />
          </div>
          <div className="w-full md:w-1/2 px-3">
            <label
              className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
              htmlFor="grid-study-type"
            >
              Study Type
            </label>
            <input
              className="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-200 rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
              id="grid-study-type"
              type="text"
              placeholder="e.g. Bachelor, Master"
              name="studyType"
            />
          </div>
        </div>

        <div className="flex flex-wrap -mx-3 mb-6">
          <div className="w-full md:w-1/2 px-3 mb-6 md:mb-0">
            <label
              className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
              htmlFor="grid-start-date"
            >
              Start date
            </label>
            <input
              className="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-200 rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
              id="grid-start-date"
              type="date"
              name="startDate"
            />
          </div>
          <div className="w-full md:w-1/2 px-3">
            <label
              className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
              htmlFor="grid-end-date"
            >
              End date
            </label>
            <input
              className="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-200 rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
              id="grid-end-date"
              type="date"
              name="endDate"
            />
          </div>
        </div>

        <div className="flex flex-wrap -mx-3 mb-6">
          <div className="w-full px-3">
            <label
              className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
              htmlFor="grid-score"
            >
              Score / GPA
            </label>
            <input
              className="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-200 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
              id="grid-score"
              type="text"
              placeholder="e.g. 4.0"
              name="score"
            />
          </div>
        </div>

        <div className="flex flex-wrap -mx-3 mb-6">
          <div className="w-full px-3">
            <label
              className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
              htmlFor="grid-courses"
            >
              Courses
            </label>
            <input
              className="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-200 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
              id="grid-courses"
              type="text"
              placeholder="Enter courses (comma separated)"
              name="courses"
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

export default EducationForm;
