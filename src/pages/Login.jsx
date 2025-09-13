import { useState } from "react";
import { useNavigate } from "react-router-dom";

export function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
      
    const navigate = useNavigate();

    function submit  (e){
        e.preventDefault();

        if (email =="admin@gmail.com" && password == "2526"){
            navigate('/gallery')
        }else{
            alert("Invalid cridenti");
        }
    };
    
  return (
    <main className="h-140 p-10 bg-amber-500">
      <form action="" onSubmit={submit} className="border rounder w-100 grid gap-4 h-120 text-left bg-gradient-to-b bg-green-300 to-blue-300 text-red-400 justify-center">
        <h1 >Admin Page</h1>
        <label htmlFor="email">Emali</label>
        <input
          type="email"
          name="email"
          id="email"
          placeholder="Enter your email"
          onChange={(e) => setEmail(e.target.value)}
          className="border w-80"
        />
        <label htmlFor="password">Password</label>
        <input
          type="password"
          name="password"
          id="password"
          placeholder="●●●●●●●●●"
           onChange={(e) => setPassword(e.target.value)}
          className="border"
        />
        <button type="submit" className="p-4 h-20">Submit</button>
      </form>
    </main>
  );
}
