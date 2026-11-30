import { useState } from "react"

export default function From(){
    let [fullName , setFullName] = useState("Pritam");

    let handleNameChange = (event)=>{
        setFullName(event.target.value);
        
    }
    return(
        <form action="">
            <input placeholder="Enter Full Name" type="text" value={fullName} onChange={handleNameChange} />
            <button>Submit</button>
        </form>
    )
}