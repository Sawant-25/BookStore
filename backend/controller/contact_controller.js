import Contact from "../modal/contact_modal.js";

export const submitContact= async (req,res)=>{
    try {
        const {name,email,message}=req.body;

        if(!name || !email || !message){
            return res.status(400).json({message:"All fields are required"});
        }

        const newContact=new Contact({name,email,message});
        await newContact.save();

        res.status(201).json({message:"Contact form submitted successfully!!"});
    } catch (error) {
        console.log(error)
        res.status(500).json({message:"Internal Server Error!"});
    }
};
