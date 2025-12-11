import React, { useEffect, useState } from "react";

const CertificatesForm: React.FC = () => {
  const [jsondata, setJsonData] = useState<any>(null);

  const addCertificate = (formData: FormData) => {
    console.log("Adding certificate");

    const exist = localStorage.getItem("jsonresume_schema");

    if (exist) {
      const data = JSON.parse(exist);
      const newCertificate = {
        name: formData.get("name"),
        date: formData.get("date"),
        issuer: formData.get("issuer"),
        url: formData.get("url"),
      };
      data.certificates.push(newCertificate);
      localStorage.setItem("jsonresume_schema", JSON.stringify(data));
      setJsonData(data);
      console.log("New certificate added:", newCertificate);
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
      <form className="w-full max-w-lg" action={addCertificate}>
        <div className="flex flex-wrap -mx-3 mb-6">
          <div className="w-full px-3">
            <label
              className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
              htmlFor="grid-name"
            >
              Certificate Name
            </label>
            <input
              className="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-200 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
              id="grid-name"
              type="text"
              placeholder="Enter certificate name"
              name="name"
            />
          </div>
        </div>

        <div className="flex flex-wrap -mx-3 mb-6">
          <div className="w-full px-3">
            <label
              className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
              htmlFor="grid-date"
            >
              Date
            </label>
            <input
              className="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-200 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
              id="grid-date"
              type="date"
              name="date"
            />
          </div>
        </div>

        <div className="flex flex-wrap -mx-3 mb-6">
          <div className="w-full px-3">
            <label
              className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
              htmlFor="grid-issuer"
            >
              Issuer
            </label>
            <input
              className="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-200 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
              id="grid-issuer"
              type="text"
              placeholder="Enter issuer name"
              name="issuer"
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
              placeholder="Enter certificate URL"
              name="url"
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

export default CertificatesForm;
