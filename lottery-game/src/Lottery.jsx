import { useState } from "react";
import Ticket from "./Ticket";
import { genTicket } from "./helper";

export default function Lottery(){
    const [ticket , setTicket] = useState(()=> genTicket(n));

    let buyTicket = ()=>{
        setTicket(genTicket(n));
    }
    return(
        <div>
            <h1>Lottery Game </h1>
            <Ticket ticket = {ticket}/>
        </div>
    )
}