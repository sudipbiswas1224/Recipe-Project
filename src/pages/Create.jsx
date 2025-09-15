import { nanoid } from "nanoid";
import React, { useContext, useEffect } from "react";
import { useForm } from "react-hook-form";
import { recipecontext } from "../context/RecipeContext";
import { toast, ToastContainer } from "react-toastify";
import { useNavigate } from "react-router-dom";

const Create = () => {
  const { register, handleSubmit, reset } = useForm();
  const { data, setData } = useContext(recipecontext);
  const navigate = useNavigate();

  //handling form submission
  const onSubmit = async (newData) => {
    newData.id = nanoid();
    newData.fav = false;

    const copyData = [...data];
    copyData.push(newData);

    localStorage.setItem('recipes', JSON.stringify(copyData));
    setData(copyData);
    toast.success("New recipe added!");
    reset();
    navigate("/recipes");
  };

  useEffect(() => {
    console.log(data);
  }, [data]);
  return (
    <form
      className="grid gap-5 md:gap-6 grid-cols-1 md:grid-cols-2 max-w-3xl w-full"
      onSubmit={handleSubmit(onSubmit)}
    >
      <input
        {...register("image")}
        type="url"
        placeholder="Image URL"
        className="outline-none border-b border-gray-500 bg-transparent py-1"
      />
      <input
        {...register("title")}
        type="text"
        placeholder="Recipe Title"
        className="outline-none border-b border-gray-500 bg-transparent py-1"
      />
      <textarea
        {...register("description")}
        placeholder="Recipe Description"
        className="outline-none border-b border-gray-500 bg-transparent py-1 md:col-span-2 min-h-24"
      />
      <textarea
        {...register("ingredients")}
        placeholder="Ingredients (comma separated)"
        className="outline-none border-b border-gray-500 bg-transparent py-1 md:col-span-2 min-h-24"
      />
      <textarea
        {...register("instructions")}
        placeholder="Instructions (comma separated)"
        className="outline-none border-b border-gray-500 bg-transparent py-1 md:col-span-2 min-h-24"
      />
      <select
        {...register("type")}
        className="border-b border-gray-500 bg-gray-800 py-1"
      >
        <option value="breakfast">Breakfast</option>
        <option value="lunch">Lunch</option>
        <option value="dinner">Dinner</option>
      </select>
      <div className="md:col-span-2 flex gap-4 pt-2">
        <button className="px-5 py-2 bg-gray-950 rounded active:scale-95 text-sm font-medium">
          Save Recipe
        </button>
        <button
          type="button"
          onClick={() => reset()}
          className="px-5 py-2 bg-gray-600/60 rounded active:scale-95 text-sm"
        >
          Reset
        </button>
      </div>
    </form>
  );
};

export default Create;
