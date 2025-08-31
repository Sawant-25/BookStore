import React from 'react'

const Cards = ({item}) => {
    console.log(item);
  return (
    <>
    <div className='mt-4 my-3 p-3'>
        <div className="card bg-base-100 w-full max-w-md rounded-xl hover:scale-105 shadow-xl hover:shadow-2xl  transition-shadow duration-300 dark:bg-slate-900 dark:text-white dark:border">
  <figure>
    <img
      // src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
      src={item.image}
      alt={item.name} />
  </figure>
  <div className="card-body ">
    <div className='flex justify-between items-center card-title'>
       <h2>{item.name}</h2>
      <div className="badge badge-secondary ">{item.category}</div>
      </div>
    
    <p>{item.title}</p>
    <div className="card-actions justify-between">
      <div className="badge badge-outline rounded-full border-[1px]">{item.price}</div>
      <div className="cursor-pointer px-2 py-1 rounded-full border-[2px] hover:bg-pink-500 hover:text-white  duration-200">Buy Now</div>
    </div>
  </div>
</div>
    </div>
    </>
  )
}

export default Cards
