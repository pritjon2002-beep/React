import { useState } from "react"
import CommentsForm from "./CommentsForm"

export default function Comment(){
    let[comments , setComments] = useState([{
        username: "@pj",
        remarks: "great job ",
        rating : 5,
    }])

    let addNewComment = (comment)=>{
        setComments((currComments) => [...currComments, comment])
    }

    return(
        <div>
            <h3>All Comments</h3>
            {comments.map((comment , idx)=> (
                <div key={idx}>
                <span>{comment.remarks}</span> &nbsp;
                <span>rating : {comment.rating}</span><br />
                <span>-{comment.username}</span>
            </div>
            ) )}
            
            <br /><br />
            <CommentsForm addNewComment = {addNewComment} />
        </div>
    )
}