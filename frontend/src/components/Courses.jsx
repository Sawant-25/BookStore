import React from 'react'
import {useState, useEffect} from 'react';
import Cards from './cards';
import {Link} from 'react-router-dom';
import axios from 'axios';
import { get } from 'mongoose';
const Courses = () => {
     const [list, setList] = useState([]);
     
       useEffect(() => {
        const getBook=async ()=>{
            try {
             const res = await axios.get("http://localhost:3000/book");
             console.log(res.data);
             setList(res.data);
            } catch (error) {
                console.log("Error :",error);
            }
        }
        getBook();
        //  fetch("/list.json")
        //    .then((res) => res.json())
        //    .then((data) => setList(data))
        //    .catch((err) => console.error("Error loading list.json:", err));
       }, []);
       console.log(list);
  return (
   <>
    <div className='max-w-screen-2xl container mx-auto md:px-20 px-4'>
    <div className='mt-28 items-center justify-center text-center'>
        <h1 className='text-2xl md:text-4xl'>
            We're delighted to have you <span className='text-pink-500'>Here! :)</span>
        </h1>
        <p className='mt-12'>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Suscipit totam dolores aspernatur repellendus, consectetur ut hic autem reiciendis ullam eos natus amet ea exercitationem sequi. Maxime consequuntur laborum obcaecati minima.
            Unde accusantium quis perspiciatis mollitia dolorem neque error optio amet repudiandae quidem! Est nihil asperiores, accusantium itaque perspiciatis minus obcaecati, consequatur odio odit optio voluptatem laudantium vero nulla eum quod?
            Explicabo laboriosam nesciunt harum, at eligendi numquam natus possimus dolorem facilis neque illum sunt voluptatum repellat enim vero rerum recusandae a suscipit. Natus provident, harum repellat quod voluptates cum dicta.
        </p>
        <Link to="/">
        <button className='mt-6 bg-pink-500 text-white px-4 py-2 rounded-md hover:bg-pink-700 duration-300'>Back</button>
       </Link>
    </div>

    <div className='mt-12 grid grid-cols-1 md:grid-cols-3'>
        {
            list.map((item)=>(
                <Cards item={item}  key={item.id} />
           ))
        }
    </div>
    </div>
   
   
   </>
  )
}

export default Courses
