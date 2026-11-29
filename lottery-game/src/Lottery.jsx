import { useState } from "react";
import Ticket from "./Ticket";
import { genTicket } from "./helper";
import Button from "./Button";

export default function Lottery({n,winCondition}){
    const [ticket , setTicket] = useState(()=> genTicket(n));

    let isWinning = winCondition(ticket);
    
    let buyTicket = ()=>{
        setTicket(genTicket(n));
    }

    return(
        <div>
            <h1>Lottery Game </h1>
            <Ticket ticket = {ticket}/>
            <h3> {isWinning && "Congratulations you win the lottery"} </h3>
            <Button action = {buyTicket} />
        </div>
    )
}