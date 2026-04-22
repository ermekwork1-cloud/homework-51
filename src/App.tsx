import './App.css'
import Lottery from "./Lottery.tsx";
import {useState} from "react";

const App = () => {
    const [num, setNumber] = useState([5, 11, 16, 23, 32]);
    const getRandomNumber = () => {
        const newNumbers: number[] = [];
        while (newNumbers.length < 5) {
            const randomNumber: number = Math.floor(Math.random() * (36 - 5 + 1)) + 5;
            if (!newNumbers.includes(randomNumber)) {
                newNumbers.push(randomNumber);
            }
        }
        newNumbers.sort((a: number, b: number) => a - b);
        setNumber(newNumbers);
    }

    const handleClick = () => {
        getRandomNumber();
    }
  return (
      <>
          <Lottery number={num[0]}/>
          <Lottery number={num[1]}/>
          <Lottery number={num[2]}/>
          <Lottery number={num[3]}/>
          <Lottery number={num[4]}/>
          <button onClick={handleClick} className={'btnChange'}>New number</button>
      </>
  )
};

export default App
