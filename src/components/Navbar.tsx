import React from 'react'
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import MotorIcon from '../images/motorcycle_wallpaper.png';
import { useNavigate } from 'react-router-dom';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import { useDispatch, useSelector } from 'react-redux';
import { filterProducts, setCurrentUser, setDrawer, setProducts } from '../redux/appSlice';
import { toast } from 'react-toastify';
import productService from '../services/ProductService';
import type { ProductType } from '../types/Types';
import { FaBasketShopping } from "react-icons/fa6";
import Badge from '@mui/material/Badge';
import type { RootState } from '../redux/store';

function Navbar() {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const { basket } = useSelector((state: RootState) => state.basket);

    const logOut = () => {
        localStorage.removeItem('currentUser');
        dispatch(setCurrentUser(null));
        navigate('/login');
        toast.success('Exited!');
    }
    const handleFilter = async (e: React.ChangeEvent<HTMLInputElement>) => {
        try {
            if (e.target.value) {
                dispatch(filterProducts(e.target.value));
            } else {
                const products: ProductType[] = await productService.getAllProducts();
                dispatch(setProducts(products));
            }
        } catch (error) {
            toast.error('An error occurred while filtering!');
        }
    }
    const openDrawer = () => {
        dispatch(setDrawer(true));
    }
    return (
        <AppBar position="static" sx={{ backgroundColor: '#2f693e' }}>
            <Toolbar>
                <IconButton
                    onClick={() => navigate('/')}
                    size="large"
                    edge="start"
                    color="inherit"
                    aria-label="menu"
                    sx={{ mr: 2 }}
                >
                    <img src={MotorIcon} width={60} height={60} />
                </IconButton>
                <Typography variant="h6" component="div" sx={{ flexGrow: 1, cursor: 'pointer' }}>
                    Road
                </Typography>
                <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
                    <TextField
                        sx={{ width: '300px', marginBottom: '25px', marginRight: '20px' }}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleFilter(e)}
                        id="searchInput"
                        placeholder='Search...'
                        slotProps={{
                            input: {
                                startAdornment: (
                                    <InputAdornment position="start">
                                    </InputAdornment>
                                ),
                                style: {
                                    color: 'lightgrey', borderBottom: '1px solid lightgrey'
                                }
                            },
                        }}
                        variant="standard"
                    />
                    <Badge badgeContent={basket.length} color="warning" sx={{ margin: '0px 10px', cursor: 'pointer' }}>
                        <FaBasketShopping onClick={openDrawer} style={{ fontSize: '18px', cursor: 'pointer' }} />
                    </Badge>
                    <Button onClick={logOut} sx={{ textTransform: 'none', color: 'lightgrey' }} color="inherit">Sign Out</Button>
                </div>
            </Toolbar>
        </AppBar>
    )
}

export default Navbar