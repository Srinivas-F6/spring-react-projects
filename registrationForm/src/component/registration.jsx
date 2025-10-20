import { useRegisterMutation } from "../store/apislice";
import { Login } from "./login";
import { useState } from "react";

export function Registration(){

    const [registerUser, { data, isLoading, error }] = useRegisterMutation();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phonenumber: "",
    state: "",
    city: ""
  })

  const handleForm = (e)=>{
     setForm({...form, [e.target.name]:e.target.value})
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await registerUser(form).unwrap();
      alert("registration successfull")
      setForm({
        name: "",
        email: "",
        password: "",
        phonenumber: "",
        state: "",
        city: ""
      });
    }
    catch (e) {
      console.error(e);
    }
  }

    return(
        <>
         <form onSubmit={handleSubmit}>
        <input type='text' name='name' placeholder='Enter the name' value={form.name} onChange={handleForm} required /> <br/><br/>
        <input type='email' name='email' placeholder='Enter the email' value={form.email} onChange={handleForm} required /><br/><br/>
        <input type='password' name='password' placeholder='Enter the password' value={form.password} onChange={handleForm} required /><br/><br/>
        <input type='text' name='phonenumber' placeholder='Enter the phone number' value={form.phonenumber} onChange={handleForm} required /><br/><br/>
        <input type='text' name='state' placeholder='Enter the state' value={form.state} onChange={handleForm} required /><br/><br/>
        <input type='text' name='city' placeholder='Enter the city' value={form.city} onChange={handleForm} required /><br/><br/>
        <input type='submit' value="Submit" />
      </form>
      {
        isLoading && <h1>Loading....</h1>
      }
      {
         data && 
         <>
           <p>Name: {data?.name}</p>
           <p>Email: {data?.email}</p>
           <p>City: {data?.city}</p>   
         </>
      }
    </>
    )
}