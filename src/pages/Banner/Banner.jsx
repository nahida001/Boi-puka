import React from 'react';
import eBook from "../../assets/ebook.png"
const Banner = () => {
    return (
       

        <div className="hero bg-base-100 min-h-screen px-12 my-5">
  <div className="hero-content flex-col lg:flex-row-reverse">
    <img
      src={eBook} className="max-w-sm rounded-lg shadow-2xl"
    />
    <div>
      <h1 className="text-5xl font-bold">Books to freshen up your bookshelf</h1>
      
      <button className="btn btn-primary mt-10">View The List</button>
    </div>
  </div>
</div>
    );
};

export default Banner;