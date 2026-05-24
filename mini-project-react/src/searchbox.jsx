import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import './searchbox.css';
import { useState } from 'react';

export default function Searchbox({updateinfo}){
    let [city,setCity]= useState("");

    const API_URL ="https://api.openweathermap.org/data/2.5/weather";
    const API_KEY="fb066c17d1f3fb5e92c02a2cab1b693e";
    let getweatherinfo =async()=>{

       let response= await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
       let jsonresponse=await response.json();
       console.log(jsonresponse);
       let result={
        city:city,
        temp: jsonresponse.main.temp,
        tempmin:jsonresponse.main.temp_min,
        tempmax: jsonresponse.main.temp_max,
        humidity :jsonresponse.main.humidity,
        feelslike: jsonresponse.main.feels_like,
        weather:jsonresponse.weather[0].description,

       };
       console.log(result);
       return result;
    };



    let handlechange=(evt)=>{
        setCity(evt.target.value);


    }
    let handlesubmit= async(evt)=>{

        evt.preventDefault();
        console.log(city);
        setCity("");
        let newInfo=await getweatherinfo();
        updateinfo(newInfo);
    }

    return(
        <div className='searchbox'>
           
            <form onSubmit={handlesubmit}>
                <TextField id="outlined-basic" label="city" variant="outlined"  required value={city} onChange={handlechange}/>
                <br />
                <br />
                 <Button variant="contained" type='submit' >
        search
      </Button>
            </form>
        </div>
    )
}