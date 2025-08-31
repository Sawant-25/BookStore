import React from 'react'
import {useForm} from 'react-hook-form';
import axios from 'axios';
import toast from 'react-hot-toast';
import {Link, useNavigate} from 'react-router-dom';
const Contact = () => {
    const navigate=useNavigate();
      const closeModal = () => {
    document.getElementById("contact").close();
  };

  const{
    register,
    handleSubmit,
    formState:{errors},
  }=useForm();

  const onSubmit=async (data)=>{
    const contactInfo={
        name:data.name,
        email:data.email,
        message:data.message,
      }
    await axios.post("http://localhost:3000/contact/contactus",contactInfo).then((res)=>{
        console.log(res.data);
        if(res.data){
          toast.success("Submitted Successful!!!");
          setTimeout(()=>{
            document.getElementById("contact").close();
          navigate("/");
          },3000)
          
        }
      }).catch((error)=>{
        if(error.response){
          console.log(error);
        toast.error("Error: "+error.response.data.message);
        setTimeout(()=>{},3000);
              }
      })
  }
  return (
    <>
    {/* this dialog id is used in navbar login button to open this modal */}
<dialog id="contact" className="modal" open>
  <div className="modal-box">
    <form onSubmit={handleSubmit(onSubmit)} method="dialog">
      {/* if there is a button in form, it will close the modal */}
      <Link to="/" 
      onClick={closeModal}
      className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</Link>
    
    <h3 className="font-bold text-lg">Contact Us</h3>
    <div className='mt-4 space-y-2'>
        <span>Name</span><br />
        <input type="text" 
        placeholder='Enter your name' 
        className='w-80 px-3 py-1 border rounded-md outline-none'
        {...register('name',{required:true})}
        /> <br />
        {errors.name && <span  className='text-sm text-red-500 '>Name required!!</span>}
    </div>
    <div className='mt-4 space-y-2'>
        <span>Email</span><br />
        <input type="email" 
        placeholder='Enter your email' 
        className='w-80 px-3 py-1 border rounded-md outline-none'
        {...register('email',{required:true})}
        /> <br />
        {errors.email && <span  className='text-sm text-red-500 '>Email required!!</span>}
    </div>
    <div className='mt-4 space-y-2'>
        <span>Message</span><br />
        <textarea className=" w-80 px-3 py-1 border rounded-md outline-none"
         placeholder="Type your message"
         {...register('message',{required:true})} ></textarea><br />
         {errors.message && <span  className='text-sm text-red-500 '>Message required!!</span>}
   
    </div>
    <div className='flex justify-around px-1 py-3'>
        <button type='submit' className='bg-pink-500 text-white rounded-md px-3 py-1 hover:bg-pink-700 duration-200'>Submit</button>
    </div>
</form>
  </div>
</dialog>
    </>
  )
}


export default Contact;
