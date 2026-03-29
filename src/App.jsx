import counter from './counter'
import batsmen from './batsmen';
import './App.css'
import Counter from './counter'
import Batsman from './batsmen';

function App() {

  function handleclick(){

    alert("i am clicked")

  }
  

  const handleclick2 = () =>{
    alert("click 2")
  }


  function handleAdd(num){

    const sum = num+5;
    alert(sum)

  }



  return (
    <>
  
       <Batsman></Batsman>



    <button onClick={handleclick}> Click me</button>
    <button onClick={handleclick2}> Click me 2</button>
    <button onClick={function handleclick3() {
      alert("clicked 3")
    }}> Click me 3</button>


    <button onClick={ () => alert("clicked 4")}> Click me 4</button>
    <button onClick={ () =>     handleAdd(7)}> Click and add</button>

    <Counter></Counter>
      
    </>
  )
}

export default App
