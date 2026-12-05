import React from "react";
import ProductsContainer from "./components/ProductsContainer";

const Home = () => {
  return (
    <div>
      <header className="my-10">
        <h1 className="text-center text-3xl ">FullStack Crud</h1>
      </header>
      <main>
        <div className="w-[80%] mx-auto my-10">
          <ProductsContainer />
        </div>
      </main>
    </div>
  );
};

export default Home;
