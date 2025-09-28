import React, { useEffect, useState } from 'react';
import { useLoaderData} from 'react-router';
import {getStoredBook} from '../utility/addToDB';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import Book from '../Book/Book';

const readList = () => {
    const [readLists,setReadlisd]=useState([])
    const [sort,setSort]=useState("")
    //sudhu matro id diye kivab e full data ber korty parbo
    const data=useLoaderData();
   

    useEffect(()=>{
        const storeBookData=getStoredBook();
       const convertedstoreBookData=storeBookData.map(id=>parseInt(id))
       const myReadList=data.filter(book=>convertedstoreBookData.includes(book.bookId))
     setReadlisd(myReadList);

    },[])
    const handleSort=(type)=>{
        setSort(type)
        if(type==="pages"){
          const sortBypage=[...readLists].sort((a,b)=>a.totalPages-b.totalPages)
          setReadlisd(sortBypage)
        }
        if(type==="ratings"){
          const sortByRatings=[...readLists].sort((a,b)=>a.rating-b.rating)
          setReadlisd(sortByRatings)
        }
    }


    return (
        <div>
           <div className="dropdown">
  <div tabIndex={0} role="button" className="btn m-1">Sort By:{sort?sort:""}</div>
  <ul tabIndex={0} className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
    <li><a onClick={()=>handleSort("pages")}>Pages</a></li>
    <li><a onClick={()=>handleSort("ratings")}>Ratings</a></li>
  </ul>
</div>
           <Tabs>
    <TabList>
      <Tab>Read Book List</Tab>
      <Tab>My wish List</Tab>
    </TabList>

    <TabPanel>
      <h2>Book I Read {readLists.length}</h2>
      {
        readLists.map(b=><Book key={b.bookId} singleBook={b}></Book>)
      }
    </TabPanel>
    <TabPanel>
      <h2>Book I Wish List</h2>
    </TabPanel>
  </Tabs>
        </div>
    );
};

export default readList;