import { useForm } from "react-hook-form";

function HookForm() {
  const { register, handleSubmit } = useForm();

  const onSubmit = (data:any) => {
    console.log(data); // Récupère les données du formulaire
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input
        className="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-200 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
        {...register("nom")}
        placeholder="nom"
      />
      <input
        className="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-200 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
        {...register("email")}
        placeholder="email"
      />
      <button type="submit">Envoyer</button>
    </form>
  );
}
export default HookForm;