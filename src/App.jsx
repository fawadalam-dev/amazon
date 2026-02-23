import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useEffect } from 'react'
import axios from 'axios'
import Chatbot from './components/Chatbot'
function App() {
  const [count, setCount] = useState(0)
  const [weather, setweather] = useState(0);
  const [isFetching, setisFetching] = useState(false);
  const [myRoom, setMyRoom] = useState("Nexskills");

  useEffect(() => {
    async function fetchWeather() {
      try {
        setisFetching(true);
        const weatherRef = await axios.get("https://p2pclouds.up.railway.app/v1/learn/weather?city=lahore");
        const weatherData = weatherRef.data;
        setweather(weatherData.current.temp_c);
        setisFetching(false);
      } catch (err) {
        setisFetching(false);
        console.log("Something went wrong", err);
      }

    }
    fetchWeather();
  }, [count]);

  useEffect(() => {

  })
  return (
    <>

      <Chatbot name={myRoom} setMyRoom={setMyRoom} />
      <div>
        <h1>Weather in Lahore: {isFetching ? "Fetching..." : weather}</h1>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
