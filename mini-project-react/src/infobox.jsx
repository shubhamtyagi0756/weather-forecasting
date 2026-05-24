import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import './searchbox.css';

export default function Infobox({info}) {
    const Img_url = "https://tse1.mm.bing.net/th/id/OIP.ZsDkbgBV64JH1_OP0XSxbgHaDK?pid=Api&P=0&h=180"

    
    return (
        <div className='card_container'>
            <div className="infobox">
                <br />


                <Card sx={{ maxWidth: 345 }}>
                    <CardMedia
                        sx={{ height: 140 }}
                        image={Img_url}
                        title="green iguana"
                    />
                    <CardContent>
                        <Typography gutterBottom variant="h5" component="div">
                            {info.city}
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>
                            <div>
                                Temperature={info.temp}&deg;c
                            </div>
                            <div>
                                humidity={info.humidity}
                            </div>
                            <div>
                                The weather can be described as {info.weather}

                            </div>

                        

                    </Typography>
                </CardContent>

            </Card>

        </div>
    </div>);

}