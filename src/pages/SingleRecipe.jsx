import React, { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { recipecontext } from "../context/RecipeContext";
import { useForm } from "react-hook-form";
import { toast, ToastContainer } from "react-toastify";

const SingleRecipe = () => {
  const { id } = useParams();
  const { data, setData } = useContext(recipecontext);
  const recipe = data?.find((r) => r.id === id);
  const navigate = useNavigate();

  if (!recipe) return <div>Recipe not Found.</div>;
  const handleback = () => {
    navigate(-1);
  };

  /* update form */
  const { register, handleSubmit, reset } = useForm();

  const onSubmit = async (updatedRecipe) => {
    console.log(updatedRecipe);
    setData((prev) => {
      return prev.map((r) =>
        r.id === id ? { ...r, ...updatedRecipe, id } : r
      );
    });
    toast.success("Recipe Updated");
  };

  const handleDelete = () => {
    const filteredData = data.filter((r) => r.id !== id);
    setData(filteredData);
    toast.success("Recipe Deleted");
    navigate("/recipes");
  };

  const toggleHeart = () => {
    setData((prev) => {
        return prev.map(r => 
          r.id === id ? {...r , fav:!r.fav} : r
        )
    })
  };

 

  // Removed localStorage sync here; persistence is now handled in the central RecipeContext.

  return recipe ? (
    <div className="flex flex-col lg:flex-row gap-10 min-h-screen">
      <div className="lg:w-1/2 w-full">
        <div className="border-2 border-gray-600/50 px-4 py-6 flex flex-col gap-3 rounded-md min-h-[50vh]">
          <div className="w-full max-w-sm aspect-square mx-auto overflow-hidden rounded-md">
            <img
              className="w-full h-full object-cover"
              src={recipe.image}
              alt={recipe.title}
              loading="lazy"
            />
          </div>
          <div className="flex items-center gap-5">
            <h2 className="text-lg font-semibold">{recipe.title}</h2>
            <button
              onClick={toggleHeart}
              className="h-full w-auto pt-1 relative flex items-center justify-center"
            >
              {recipe.fav ? (
                <i className="ri-heart-fill text-red-400"></i>
              ) : (
                <i className="ri-heart-line text-red-400"></i>
              )}
            </button>
          </div>
          <p className="text-sm opacity-80">
            <span className="font-medium">Description:</span>{" "}
            {recipe.description}
          </p>
          <p className="text-sm opacity-80">
            <span className="font-medium">Ingredients:</span>{" "}
            {recipe.ingredients}
          </p>
          <p className="text-sm opacity-80">
            <span className="font-medium">Instructions:</span>{" "}
            {recipe.instructions}
          </p>
          <p className="text-sm opacity-80">
            <span className="font-medium">Type:</span> {recipe.type}
          </p>
          <div className="pt-2">
            <button
              onClick={handleback}
              className="px-4 py-2 bg-gray-500/60 hover:bg-gray-500 rounded active:scale-95 text-sm"
            >
              Back
            </button>
          </div>
        </div>
      </div>

      {/* form for update */}
      <div className="lg:w-1/2 w-full">
        <div className="border-2 border-gray-600/50 px-4 py-6 flex flex-col rounded-md min-h-[50vh]">
          <h3 className="font-semibold text-xl mb-6">Update Form</h3>
          <form className="grid gap-4" onSubmit={handleSubmit(onSubmit)}>
            <input
              {...register("image")}
              defaultValue={recipe.image}
              type="url"
              placeholder="Image URL"
              className="outline-none border-b border-gray-500 bg-transparent py-1"
            />
            <input
              {...register("title")}
              defaultValue={recipe.title}
              type="text"
              placeholder="Title"
              className="outline-none border-b border-gray-500 bg-transparent py-1"
            />
            <textarea
              {...register("description")}
              defaultValue={recipe.description}
              placeholder="Description"
              className="outline-none border-b border-gray-500 bg-transparent py-1 min-h-20"
            />
            <textarea
              {...register("ingredients")}
              defaultValue={recipe.ingredients}
              placeholder="Ingredients (comma separated)"
              className="outline-none border-b border-gray-500 bg-transparent py-1 min-h-20"
            />
            <textarea
              {...register("instructions")}
              defaultValue={recipe.instructions}
              placeholder="Instructions (comma separated)"
              className="outline-none border-b border-gray-500 bg-transparent py-1 min-h-20"
            />
            <select
              defaultValue={recipe.type}
              {...register("type")}
              className="border-b border-gray-500 bg-gray-800 py-1"
            >
              <option value="breakfast">Breakfast</option>
              <option value="lunch">Lunch</option>
              <option value="dinner">Dinner</option>
            </select>
            <div className="flex gap-3 pt-2">
              <button className="px-4 py-2 bg-green-700 rounded active:scale-95 text-sm font-medium">
                Update Recipe
              </button>
              <button
                type="button"
                onClick={handleDelete}
                className="px-4 py-2 bg-red-500 rounded active:scale-95 text-sm font-medium"
              >
                Delete
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  ) : (
    "Loading"
  );
};

export default SingleRecipe;
