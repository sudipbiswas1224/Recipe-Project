import React, { useContext, useEffect } from "react";
import { useForm } from "react-hook-form";
import { recipecontext } from "../context/RecipeContext";
import RecipeCard from "../components/RecipeCard";

const Recipes = () => {
  const { data, setData } = useContext(recipecontext);
  

  const renderRecipes = data.map((recipe) => {
    return <RecipeCard key={recipe.id} recipe={recipe} />;
  });
  if(!renderRecipes.length){
    return <p>No recipes found!</p>
  }
 

  return (
    <div className="grid gap-5 sm:gap-6 md:gap-8 grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 place-items-stretch">
      {renderRecipes}
    </div>
  );
};

export default Recipes;
