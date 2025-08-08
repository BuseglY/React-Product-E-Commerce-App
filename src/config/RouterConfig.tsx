import React from 'react'
import { Route, Routes } from "react-router";
import HomePage from '../pages/HomePage';
import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';
import ProductDetail from '../pages/ProductDetail';

function RouterConfig() {
    return (
        <Routes>
            <Route path='/' element={<HomePage />}></Route>
            <Route path='/login' element={<LoginPage />}></Route>
            <Route path='/register' element={<RegisterPage />}></Route>
            <Route path='/product-detail/:productId' element={<ProductDetail />}></Route>
        </Routes>
    )
}

export default RouterConfig