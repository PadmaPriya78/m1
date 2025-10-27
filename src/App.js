import React, {useState} from "react";
function App(){
  const [email,setEmail]=useState("");
  const [name,setName]=useState("");
  const [message,setMessage]=useState("");
  const  handleSubmit=(e)=>{
    e.preventDefault();
    if(!name || !email){
      setMessage("required field");
    }
    else if(!/\S+@\S+\.\S+/.test(email)){
      setMessage("enter valid mail");
    }
    else{
      setMessage("Form submitted");
    }
  };
  return(
    <>
    <form onSubmit={handleSubmit}>
      <input 
      placeholder="name"
      value={name}
      onChange={(e)=>setName(e.target.value)}
      /><br/>
      <input
       placeholder="email"
       value={email}
       onChange={(e)=>setEmail(e.target.value)}/>
       <br/>
       <button type="submit">submit</button>

    </form>
    <p>{message}</p>
    </> 
     )
  

};
export default App;
