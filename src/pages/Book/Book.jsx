import React from 'react';
import {Link} from 'react-router';
import { FaRegStarHalfStroke } from "react-icons/fa6";
const Book = ({singleBook}) => {
    //console.log(singleBook);
    const {bookName,author,bookId,image,category,rating,tags,totalPages}=singleBook
    return (
       
        <Link to={`/BookDetails/${bookId}`}>
           <div className="card bg-base-100 w-96 shadow-sm p-4 border-b-blue-600">
  <figure className='bg-gray-100 w-[326 px] h-[230px] '>
    <img className='h-[166px] '
      src={image}  alt="Shoes" />
  </figure>
  <div className="card-body">
    <div className='flex gap-8 text-emerald-500'>
      {
        tags.map(tag=><button className='bg-gray-200 px-2 rounded-xl'>{tag}</button>)
      }
    </div>
    <h2 className="card-title">
      {bookName}
       <div className="badge badge-secondary">{totalPages}</div>
    </h2>
    
    <p>By:{author}</p>
    <div className="card-actions justify-end">
      <div className="badge badge-outline">{category}</div>
      <div className="badge badge-outline">{rating}<FaRegStarHalfStroke /></div>
    </div>
  </div>
</div>
</Link>
       
    );
};

export default Book;