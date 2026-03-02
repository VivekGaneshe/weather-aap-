import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import SunnyIcon from '@mui/icons-material/Sunny';
import "./InfoBox.css";

export default function InfoBox({info}) {
    const INIT_URL = "https://images.unsplash.com/photo-1680352267694-a7fd4c33d4e1?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8ZHVzdHklMjB3ZWF0aGVyfGVufDB8fDB8fHww";
     

    const HOT_URL="https://images.unsplash.com/photo-1447601932606-2b63e2e64331?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8aG90JTIwd2VhdGhlcnxlbnwwfHwwfHx8MA%3D%3D";
    const COLD_URL="https://images.unsplash.com/photo-1612208695882-02f2322b7fee?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y29sZCUyMHdlYXRoZXJ8ZW58MHx8MHx8fDA%3D";
  const RAIN_URL="https://images.unsplash.com/photo-1528083526517-4fc9fd9431f8?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cmFpbnklMjB3ZWF0aGVyJTIwaG91c2V8ZW58MHx8MHx8fDA%3D";

    return (
        <div className="InfoBox">
            <br /><br />
            <div className="cardContainer">
            
            <Card sx={{ maxWidth: 345 }} className='cardone' style={{backgroundColor:"rgb(170, 153, 71)",border:"4px solid rgb(195, 172, 91)"}}>
                <CardMedia
                    sx={{ height: 140 }}
                    image={info.humidity>80?RAIN_URL :info.temp>15?
                        HOT_URL:COLD_URL
                    } style={{borderRadius:"15px"}}
                    title="weather image"
                />
                <CardContent >
                    <Typography gutterBottom variant="h5" component="div" className='cardthree'>
                        {info.city}
                        {
                            info.humidity>80?<ThunderstormIcon/> :info.temp>15?
                       <SunnyIcon/>:<AcUnitIcon/>
                        }
                    </Typography>
                    {/* Error yahan tha: component="div" lagane se hydration error fix ho jayega */}
                    <Typography variant="body2" color="text.secondary" component="div" className='cardtwo'>
                        <p  className='cardtwo'>Temperature = {info.temp}&deg;C</p>
                        <p  className='cardtwo'>Humidity = {info.humidity}%</p>
                        <p  className='cardtwo'>Min Temp = {info.tempMin}&deg;C</p>
                        <p  className='cardtwo'>Max Temp = {info.tempMax}&deg;C</p>
                        <p  className='cardtwo'>The weather can be described as <i>{info.weather}</i> and feels like {info.feelslike}&deg;C</p>
                    </Typography>
                </CardContent>
            </Card>
        </div>
        </div>
    );
}