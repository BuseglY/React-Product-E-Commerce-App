import Drawer from '@mui/material/Drawer'
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import type { RootState } from '../redux/store'
import { setDrawer, updateBalance } from '../redux/appSlice';
import type { ProductType, UserType } from '../types/Types';
import Button from '@mui/material/Button';
import { calculateBasket, removeProductFromBasket, setBasket } from '../redux/basketSlice';
import { toast } from 'react-toastify';

function BasketDetails() {
    const dispatch = useDispatch();
    const { basket, totalAmount } = useSelector((state: RootState) => state.basket);

    const { drawer, currentUser } = useSelector((state: RootState) => state.app);

    const closeDrawer = () => {
        dispatch(setDrawer(false));
    }
    useEffect(() => {
        dispatch(calculateBasket());
    }, [basket]);
    const removeProduct = (productId: number) => {
        dispatch(removeProductFromBasket(productId));
    }
    const buy = () => {
        if (currentUser?.balance && currentUser.balance < totalAmount) {
            toast.warn('Your balance is not sufficient!');
            return;
        }
        if (currentUser?.balance) {
            const remainingTotal = currentUser.balance - totalAmount;
            const payload: UserType = {
                ...currentUser,
                balance: remainingTotal
            }
            dispatch(updateBalance(payload));
            dispatch(setBasket([]));
            localStorage.removeItem('basket');
            toast.success('The products have been purchased!');
        }
    }
    return (

        <Drawer open={drawer} anchor='right' sx={{ width: '300px' }} onClose={closeDrawer} >
            {
                basket && basket.map((product: ProductType, index: number) => (
                    <div key={index}>
                        <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-start', padding: '20px 30px' }}>
                            <div style={{ marginRight: '15px' }}><img src={product.image} width={60} height={60} alt='' /></div>
                            <div style={{ width: '200px' }}>
                                <div style={{ fontWeight: 'bold', fontFamily: 'arial' }}>{product.title.substring(0, 30)}</div>
                                <div>{product.description.substring(0, 40)}</div>
                            </div>
                            <div style={{ marginRight: '40px' }}>{product.count}</div>
                            <div style={{ fontFamily: 'arial', fontSize: '15px', fontWeight: 'bold', width: '70px' }}>{product.price}₺</div>
                            <div>
                                <Button size='small' sx={{ textTransform: 'none', height: '25px' }} variant='outlined' onClick={() => removeProduct(product.id)}>Remove</Button>
                            </div>
                        </div >
                    </div>
                ))
            }
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ fontSize: '18px', fontFamily: 'arial' }}>Total Amount: {totalAmount}₺</div>
                <div>
                    <Button onClick={buy} sx={{ textTransform: 'none', height: '25px', marginTop: '20px' }} size='small' variant='contained' color='success'>Buy</Button>
                </div>
            </div>
        </Drawer >
    )
}

export default BasketDetails