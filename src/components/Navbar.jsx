import React, { useState } from "react";
import { NavLink } from "react-router-dom";

const linkBase = "px-2 py-1 rounded transition-colors duration-150";
const activeClass = "text-red-300";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const navLink = (to, label, isButton = false) => (
    <NavLink
      to={to}
      key={to}
      className={({ isActive }) =>
        `${linkBase} ${
          isActive ? activeClass : "text-gray-200 hover:text-white"
        }`
      }
      onClick={() => setOpen(false)}
    >
      {isButton ? (
        <span className="bg-gray-900 px-3 py-1 rounded active:scale-95 inline-block">
          {label}
        </span>
      ) : (
        label
      )}
    </NavLink>
  );

  return (
    <nav className="mb-8">
      <div className="flex items-center justify-between">
        <span className="font-semibold text-lg tracking-wide">Recipes</span>
        <button
          className="md:hidden p-2 rounded hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-400"
          aria-label="Toggle Menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "✕" : "☰"}
        </button>
        <div className="hidden md:flex gap-6 text-sm">
          {navLink("/", "Home")}
          {navLink("/about", "About")}
          {navLink("/recipes", "Recipes")}
          {navLink("/fav-recipes", "Favourites")}
          {navLink("/create-recipe", "Create Recipe", true)}
        </div>
      </div>
      {open && (
        <div className="mt-4 flex flex-col gap-3 md:hidden text-sm">
          {navLink("/", "Home")}
          {navLink("/about", "About")}
          {navLink("/recipes", "Recipes")}
          {navLink("/fav-recipes", "Favourites", true)}
          {navLink("/create-recipe", "Create Recipe", true)}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
