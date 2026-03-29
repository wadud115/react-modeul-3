import { useState } from "react"

export default function Counter(){

    const Style = {
        border : "2px solid red"
    }




    const [count , setcount]   = useState(0);

    const handleclick = () =>{
        
        const newCount = count + 1;
        setcount(newCount)
    }
    return(
        <div style={Style}>
            <h3>Count: {count} </h3>
            <button onClick={handleclick}> Add</button>


        </div>
    )
}