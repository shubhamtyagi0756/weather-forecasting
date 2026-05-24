import Searchbox from "./searchbox"
import Infobox from "./infobox"
import { useState } from "react"

export default function WeatherApp (){

    const[weatherinfo,setweatherinfo]=useState({
         city: "Delhi",
        feelslike: 38.33,
        humidity: 21,
        temp: 39.05,
        tempmax: 39.05,
        tempmin: 39.05,
         weather: "haze"
    });

    let updateinfo=(result)=>{

        setweatherinfo(result);


    }


    return <div style={{textAlign:"center"}}>
        <h2>Weather App</h2>
        <Searchbox updateinfo={updateinfo}/>
        <Infobox info = {weatherinfo}/>
        </div>
        
}