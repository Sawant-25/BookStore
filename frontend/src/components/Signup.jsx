import React from 'react'
import { Link,  useLocation, useNavigate } from 'react-router-dom'
import Login from './Login'
import {useForm} from 'react-hook-form';
import axios from 'axios';
import toast from 'react-hot-toast';
const Signup = () => {
  const location=useLocation();
  const from=location.state?.from?.pathname || "/";
  const navigate=useNavigate();
  const{
      register,
      handleSubmit,
      formState:{errors},
    }=useForm();
  // when we click signup button then the data we entered into the fields will be stored at data, 
  // that data we will store in database
    const onSubmit=async (data)=>{
      const userInfo={
        fullname:data.fullname,
        email:data.email,
        password:data.password
      }
    await  axios.post("http://localhost:3000/user/signup",userInfo).then((res)=>{
        console.log(res.data);
        if(res.data){
          toast.success("Signup Successful!!!");
         navigate(from, {replace:true});
        }
        localStorage.setItem("Users",JSON.stringify(res.data));
      }).catch((error)=>{
        if(error.response){
          console.log(error);
        toast.error("Error: "+error.response.data.message);
        }
      })
    } 

    
  return (
    <>
    <div className='flex h-screen items-center justify-center'>
        <dialog className='modal' id="my_modal" open>
  <div className="modal-box">
    <form onSubmit={handleSubmit(onSubmit)} method="dialog">
      {/* if there is a button in form, it will close the modal */}
      <Link to="/" className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</Link>
   
    <h3 className="font-bold text-lg">Sign Up</h3>
    <div className='mt-4 space-y-2'>
        <span>Name</span><br />
        <input type="text" placeholder='John Doe' 
        className='w-80 px-3 py-1 border rounded-md outline-none'
        {...register('fullname',{required:true})}/>
        <br />
        {errors.name && <span  className='text-sm text-red-500 '>Name required!!</span>}
    
    </div>
    <div className='mt-4 space-y-2'>
        <span>Email</span><br />
        <input type="email" placeholder='abc@gmail.com' 
        className='w-80 px-3 py-1 border rounded-md outline-none'
        {...register('email',{required:true})}/>
        <br />
        {errors.email && <span  className='text-sm text-red-500 '>Email required!!</span>}
    
    </div>
    <div className='mt-4 space-y-2'>
        <span>Password</span><br />
        <input type="password" placeholder='********' 
        className='w-80 px-3 py-1 border rounded-md outline-none' 
        {...register('password',{required:true})}/> <br />
        {errors.password && <span className='text-sm text-red-500 '>Password required!!</span>}
    </div>
    <div className='flex justify-around px-1 py-3'>
        <button className='bg-pink-500 text-white rounded-md px-3 py-1 hover:bg-pink-700 duration-200'>Sign Up</button>
        <p>Have account? 
        <button 
        className='underline text-blue-500 cursor-pointer'
        onClick={()=>{
            document.getElementById("my_modal").close();
            document.getElementById("my_modal_3").showModal();
        }}> Login</button>
        {/* <Link to="/" className='underline text-blue-500 cursor-pointer'>Login</Link> */}
        
        </p>
        
    </div>
      </form>
  </div>
</dialog>
<Login />
    </div>
    </>
  )
}

export default Signup
