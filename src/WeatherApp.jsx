import SearchBox from"./Searchbox";
import InfoBox from "./InfoBox";
import Searchbox from "./Searchbox";
import { useState } from "react";
export default function WeatherApp()
{
    const [weatherInfo, setWeatherInfo]=useState({
         city: "Delhi",
        feelslike: 24.84,
        temp: 25.05,
        tempMin: 25.05,
        tempMax: 25.05,
        humidity: 47,
        weather: "haze",
    });

let updateInfo=(newInfo)=>
{
    setWeatherInfo(newInfo);
}

    return (
        <div style={{textAlign:"center"}}>
            <h1 style={{textShadow:"2px 2px 2px orange",color:"red"}}>Weather App by Delta</h1>
            <Searchbox updateInfo={updateInfo}/>
            <InfoBox info={weatherInfo}/>
        </div>
    );
}