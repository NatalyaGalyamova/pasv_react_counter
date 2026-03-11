import React, {useState} from 'react';
import Header from "./components/Header";

function App() {

    //здесь объявляем переменные и функции

    const [count, setCount] = useState(0);

    function plus() {
        setCount(count + 1);
    }

    function minus() {
        setCount(count - 1);
    }

    return (
        <div className="App">

            {/*здесь все, что мы хотим увидеть в браузере (HTML/CSS)*/}

            <Header/>

            <button onClick={plus}>Plus</button>
            <button onClick={minus}>Minus</button>
            {count}

        </div>
    );
}

export default App;
