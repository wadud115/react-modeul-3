import { useDebugValue, useState } from "react"

export default function Batsman(){
  let [runs , SetRuns] = useState(0)
 
  let [ sixes, setSixes] = useState(0)
  let [ fours , setFours] = useState(0)


  const handleSignle = ()=> {
    const updatedRuns = runs + 1;
    SetRuns(updatedRuns)
  }

  const handelfour = () =>{
    const updatedRuns = runs + 4;

    const updatefours = fours + 1;
    setFours(updatefours)
    SetRuns(updatedRuns)
  }

  const handleSix = ()=>{
    const updatedRuns = runs + 6;
    const updateSixes = sixes + 1;
    setSixes(updateSixes)

    SetRuns(updatedRuns)
  }
    return(
      
        <div>
            <h3>player: bangladeshi</h3>

            {
                runs > 50 && <p>your score 50+</p>
            }

            {
                runs > 100 && <p> your score 100+</p>
            }

              <p>six : {sixes}</p>
              <p>four : {fours}</p>
            <h1>Score : {runs}</h1>

            <button onClick={handleSignle}>single</button>
            <button onClick={handelfour}>four</button>
            <button onClick={handleSix}>six</button>

        </div>
    )
}