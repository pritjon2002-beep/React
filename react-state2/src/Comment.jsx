import { useState } from "react"

export default function Comment(){
    let[comments , setComments] = useState([{
        username: "@pj",
        remarks: "great job ",
        rating : 5,
    }])
    return(
        <div>
            <h3>All Comments</h3>
            <div>
                <span>{comments[0].remarks}</span> &nbsp;
                <span>rating : {comments[0].rating}</span><br />
                <span>-{comments[0].username}</span>
            </div>
        </div>
    )
}