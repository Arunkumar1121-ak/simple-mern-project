import React, { useState } from 'react'
import axios from 'axios';
import { useEffect } from 'react';
const Hero = () => {
    const [enteredvalue, setvalue] = useState("");
    const [fruit, setfruit] = useState([]);
    

    function handlevalue(e) {
        setvalue(e.target.value);
    }

    function handleAdd() {
        axios.post("http://localhost:3000/addfruit", { newfruit: enteredvalue });
        setfruit([...fruit,{name:enteredvalue}]);
        setvalue("");
    }

    useEffect(() => {
        axios.get("http://localhost:3000/fruitlist").then((data) => {
            setfruit(data.data);
        })
    }, []);



    return (
        <div>
            <input className='border-2 border-gray-500 p-2 m-2 rounded *:focus:outline-none'
                type="text"
                value={enteredvalue} // ✅ makes input controlled
                onChange={handlevalue}
            />
            <button onClick={handleAdd} className='border px-4 py-1 bg-pink-400 rounded '>Add</button>

            {fruit.map((item, index) => (
                <h1 key={index}>{item.name}</h1>
            ))}
        </div>
    )
}

export default Hero;
