import axios from "axios";
import React, { useEffect, useState } from "react";
import instance from "../utils/axios";

const Home = () => {
  const [products, setProducts] = useState([]);
  const fetchData = async () => {
    try {
      const { data } = await instance.get("/products/search?q=phone");
      setProducts(data.products);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    console.log("Home.jsx mounted");
    fetchData();
    return () => {
      console.log("Home.jsx unmounted");
    };
  },[]);

  const renderProducts = products.map((p) => {
    return <li key={p.title}>{p.title}</li>;
  });

  return (
    <div>
      <h1>Home</h1>
      <button onClick={fetchData} className="px-3 py-1 bg-gray-900">
        Get Data
      </button>
      <ol className="list-decimal list-inside space-y-3">{renderProducts}</ol>
    </div>
  );
};

export default Home;
