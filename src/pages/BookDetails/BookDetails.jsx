import React from 'react';
import { useLoaderData, useParams, useRouteLoaderData } from 'react-router';

const BookDetails = () => {
    const{id}=useParams()
    const bookId=parseInt(id)
    const data=useLoaderData();
   const singleBook=data.find(book=>book.bookId===bookId)
   const {image,bookName}=singleBook
    return (
      
       <div className="card card-side bg-base-100 shadow-sm">
        <figure className=''>
        <img className='w-[350px]'
        src={image} alt="Movie" />
        </figure>
      <div className="card-body">
        <h2 className="card-title">{bookName}</h2>
        <p>Click the button to watch on Jetflix app.</p>
        <div className="card-actions justify-end">
        <button className="btn btn-primary">Watch</button>
    </div>
  </div>
        </div>
        
        
    );
};

export default BookDetails;