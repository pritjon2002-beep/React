export default function CommentsForm(){
    return(
        <div>
            
            <form action="">
                <input type="text" placeholder="username" />
                <br /><br />
                <textarea placeholder="comments"></textarea>
                <br /><br />
                <input type="number" placeholder="rating" />
                <br /><br />
                <button>Add Comment</button>
            </form>

        </div>
    )
}