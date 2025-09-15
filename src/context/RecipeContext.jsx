import { createContext, useEffect, useState } from "react";

export const recipecontext = createContext(null);

const RecipeContext = ({ children }) => {
  const [data, setData] = useState(JSON.parse(localStorage.getItem('recipes')) || []);

  // Load once on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem("recipes");
      if (stored) setData(JSON.parse(stored));
    } catch (e) {
      console.warn("Failed to parse recipes from localStorage", e);
    }
  }, []);

  // Persist whenever data changes
  useEffect(() => {
    try {
      localStorage.setItem("recipes", JSON.stringify(data));
    } catch (e) {
      console.warn("Failed to save recipes to localStorage", e);
    }
  }, [data]);

  return (
    <recipecontext.Provider value={{ data, setData }}>
      {children}
    </recipecontext.Provider>
  );
};

export default RecipeContext;
