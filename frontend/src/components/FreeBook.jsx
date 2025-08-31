import React from 'react'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import axios from 'axios';
import { useState, useEffect } from 'react';
// import list from '../../public/list.json';
// from public directory we can't import the files, we've to use the path for that
import Cards from './cards.jsx';
const FreeBook = () => {
      const [list, setList] = useState([]);

  useEffect(() => {
    // fetch("/list.json")
    //   .then((res) => res.json())
    //   .then((data) => setList(data))
    //   .catch((err) => console.error("Error loading list.json:", err));
    const getBook=async ()=>{
            try {
             const res = await axios.get("http://localhost:3000/book");
             console.log(res.data);
             setList(res.data.filter((data)=>data.category=== 'free'));
            } catch (error) {
                console.log("Error :",error);
            }
        }
        getBook();
  }, []);
    var settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll:3,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: true
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          initialSlide: 1
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
  };
    // const filterData=list.filter((data)=>data.category=== 'free');
    // console.log(filterData);
  return (
   <>
   <div className='max-w-screen-2xl container mx-auto md:px-20 px-4 '>
    <div>
        <h1 className='font-semibold text-xl pb-2'>Free Courses</h1>
    <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nihil consequuntur tempora animi voluptatum dolore perferendis voluptatibus quia nulla, impedit esse accusantium, sunt illum placeat illo quas iste nemo fuga! Qui.</p>
   
    </div>
    
   <div>
    <Slider {...settings}>
        {list.map((item)=>(
            <Cards item={item}  key={item.id} />   
            // here we pass data through the props to the cards 
        ))} 

        
          
    </Slider>
   </div>
</div>
   </>
  )
}

export default FreeBook
