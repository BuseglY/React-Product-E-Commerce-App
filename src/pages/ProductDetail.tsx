import React, { useEffect, useState } from 'react'
import Container from '@mui/material/Container';
import { useParams } from 'react-router-dom'
import { useDispatch } from 'react-redux';
import { setLoading } from '../redux/appSlice';
import { toast } from 'react-toastify';
import productService from '../services/ProductService';
import type { ProductType } from '../types/Types';
import Button from '@mui/material/Button';
import { addProductToBasket } from '../redux/basketSlice';

function ProductDetail() {
    const { productId } = useParams();
    const dispatch = useDispatch();

    const [product, setProduct] = useState<ProductType | null>();

    const [count, setCount] = useState<number>(0);

    const getProductById = async (productId: number) => {
        try {
            dispatch(setLoading(true));
            const product: ProductType = await productService.getProductById(productId);
            setProduct(product);
        } catch (error) {
            toast.error('An error occurred while fetching the product!' + error);
        } finally {
            dispatch(setLoading(false));
        }
    }
    const addBasket = () => {
        if (product) {
            const payload: ProductType = {
                ...product,
                count: count
            }
            dispatch(addProductToBasket(payload));
            toast.success('Product added to cart!');
        }
    }

    useEffect(() => {
        getProductById(Number(productId));
    }, [])
    return (
        <Container maxWidth='lg'>
            {
                product && <>
                    <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'flex-start', marginTop: '60px' }}>
                        <div>
                            <img src={product.image} width={250} height={400} alt='' />
                        </div>
                        <div style={{ marginLeft: '60px', marginTop: '60px' }}>
                            <div style={{ fontFamily: 'arial', fontSize: '20px', fontWeight: 'bold' }}>{product.title}</div>
                            <div style={{ fontFamily: 'arial', fontSize: '16px', marginTop: '25px', height: '100px' }}>{product.description}</div>
                            <div style={{ fontFamily: 'arial', fontSize: '25px', fontWeight: 'bold' }}>{product.price}₺</div>
                            <div style={{ marginTop: '20px' }}>
                                <span style={{ fontSize: '40px', fontWeight: 'bold', cursor: 'pointer', marginRight: '10px' }} onClick={() => setCount(count + 1)}> + </span>
                                <span style={{ fontSize: '30px', fontFamily: 'arial' }}> {count} </span>
                                <span style={{ fontSize: '40px', fontWeight: 'bold', cursor: 'pointer', marginRight: '10px' }} onClick={() => setCount(count - 1)}> - </span>
                            </div>
                            <div>
                                <Button color='info' variant='contained' size='small' sx={{ textTransform: 'none', marginTop: '20px' }} onClick={addBasket}>Add to Cart</Button>
                            </div>
                        </div>
                    </div>
                </>
            }
        </Container>
    )
}

export default ProductDetail