import React, { useContext } from "react";
import { recipecontext } from "../context/RecipeContext";
import RecipeCard from "../components/RecipeCard";

const Fav = () => {
  const { data, setData } = useContext(recipecontext);
  const favRecipes = data.filter((recipe) => {
    return recipe.fav === true;
  });
  const renderFavRecipes = favRecipes.map(r => <RecipeCard recipe={r} />)
  return renderFavRecipes.length > 0 ? (
    <div className="grid gap-5 sm:gap-6 md:gap-8 grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 place-items-stretch">
      {renderFavRecipes}
    </div>
  ) : (
    <h3>No Favourite Recipes found</h3>
  );
  
};

export default Fav;
