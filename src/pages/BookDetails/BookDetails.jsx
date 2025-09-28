import React from 'react';
import { useLoaderData, useParams} from 'react-router';
import {addToStoreDB} from '../utility/addToDB';
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'
import { ToastContainer, toast } from 'react-toastify';
const MySwal = withReactContent(Swal)

const BookDetails = () => {
    const{id}=useParams()
    const bookId=parseInt(id)
    const data=useLoaderData();
   const singleBook=data.find(book=>book.bookId===bookId)
   const {image,bookName,review,tags,author,publisher}=singleBook || {}
   
   const handleMarkasRead= id =>{
    // MySwal.fire({
    //     title: "Good job!",
    //     text: "You clicked the button!",
    //    icon: "success"
    //   })
    toast("Wow so easy!");
    addToStoreDB(id);

   }
    return (
      
       <div className="card card-side bg-base-200 shadow-sm">
        <figure className='w-[450px] h-[500px] bg-gray-100 py-8' >
        <img className='w-[300px] '
        src={image} alt="Movie" />
        </figure>
      <div className="card-body">
        <h2 className="card-title">{bookName}</h2>
        <ToastContainer />
         <p className=''>By:{author}</p>
        <div className='flex gap-8  '>
      {
        tags.map(tag=><button className='bg-gray-200 px-2 rounded-xl text-emerald-500'>{tag}</button>)
      }
    </div>
    
       <p className='border-b-1 border-indigo-500'>{publisher}</p>

        <div className="card-actions justify-end">
        <button onClick={()=>handleMarkasRead(id)} className="btn bg-white border-2 px-5">Read</button>
         <button className="btn bg-[#50B1C9]">Wishlist</button>
    </div>
  </div>
        </div>
        
        
    );
};

export default BookDetails;