import * as React from 'react';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import type { ProductType } from '../types/Types';
import { useNavigate } from 'react-router-dom';


interface ProductCardProps {
    product: ProductType
}

function ProductCard(props: ProductCardProps) {
    const { id, title, price, description, category, image, rating } = props.product;

    const navigate = useNavigate();
    return (
        <Card sx={{ boxShadow: '1px 5px 5px lightgrey', cursor: 'pointer', maxWidth: '310px', height: '600px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', margin: '60px 10px' }}>
            <img src={image} width={200} height={200} />
            <CardContent sx={{ height: '220px' }}>
                <Typography gutterBottom variant="h5" component="div">
                    {title.substring(0, 50)}
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    {description.substring(0, 130)}...
                </Typography>
            </CardContent>
            <div>
                <h2 style={{ fontFamily: 'arial' }}>{price}₺</h2>
            </div>
            <CardActions>
                <Button onClick={() => navigate('/product-detail/' + id)} size="small" variant='outlined' color='info'>Detail</Button>
            </CardActions>
        </Card>
    )
}

export default ProductCard