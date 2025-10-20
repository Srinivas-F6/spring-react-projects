import { useEffect, useState } from "react";
import { useLoginMutation } from "../store/apislice";
import { useNavigate } from "react-router-dom";


export function Login() {

  const navigate = useNavigate();
  const [login, setLogin] = useState({
    email: "",
    password: "",
  })

  const handleForm = (e) => {
    setLogin({ ...login, [e.target.name]: e.target.value })
  }

  const [loginDetails, { data, isLoading, error, isSuccess}] = useLoginMutation();
  if(data){
    console.log(data);
  }
  if(isSuccess){
    console.log(isSuccess)
  }
  useEffect(()=>{
    if(isSuccess && data?.id){
       localStorage.setItem("token", data.id);
       navigate('/home')
       const val = localStorage.getItem("token");
       console.log(val)
    }
  },[isSuccess,data,navigate])

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await loginDetails(login).unwrap();
      console.log(res);
       
      setLogin({
        email: "",
        password: "",
      });
    } catch (err) {
      console.error("Error: ",err);
      alert(err.data);
    }
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input type="text" value={login.email} name="email" placeholder="Enter the email" onChange={handleForm} required />
        <input type="password" value={login.password} name="password" placeholder="Enter the password" onChange={handleForm} required />
        <input type="submit" value="Submit" />
      </form>
      {isLoading && <p>Loading....</p>}
      {error && <p>{error?.data}</p>}
      {data && <p>{data?.name} || {data?.email} </p>}
    </div>
  )
}