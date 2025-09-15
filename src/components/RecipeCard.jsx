import React from "react";
import { Link } from "react-router-dom";

const RecipeCard = (props) => {
  const { recipe } = props;
  return (
    <Link to={`/recipes/details/${recipe.id}`} className="block group">
      <div
        key={recipe.id}
        className="bg-gray-700/60 backdrop-blur rounded-lg flex flex-col p-3 sm:p-4 shadow hover:shadow-lg transition transform hover:-translate-y-1 hover:scale-[1.01] min-h-[340px] w-full max-w-xs mx-auto"
      >
        <div className="w-full aspect-[4/3] overflow-hidden rounded mb-3">
          <img
            src={recipe.image}
            className="w-full h-full object-cover object-center group-hover:scale-105 transition duration-300"
            alt={recipe.title}
            loading="lazy"
          />
        </div>
        <h3 className="font-semibold text-sm sm:text-base mb-1 line-clamp-1">
          {recipe.title}
        </h3>
        <p className="text-xs sm:text-sm opacity-80 line-clamp-2 mb-1">
          {recipe.description}
        </p>
        <p className="text-[11px] sm:text-xs opacity-70 line-clamp-2 mb-1">
          <span className="font-medium">Ingredients: </span>
          {recipe.ingredients}
        </p>
        <p className="text-[11px] sm:text-xs opacity-70 line-clamp-2 mb-1">
          <span className="font-medium">Instructions: </span>
          {recipe.instructions}
        </p>
        <p className="mt-auto text-[11px] sm:text-xs font-medium tracking-wide uppercase text-gray-300">
          {recipe.type}
        </p>
      </div>
    </Link>
  );
};

export default RecipeCard;
