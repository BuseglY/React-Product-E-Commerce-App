import React from 'react'
import '../css/LoginPage.css'
import TextField from '@mui/material/TextField';
import { FaUser } from "react-icons/fa";
import { FaLock } from "react-icons/fa";
import InputAdornment from '@mui/material/InputAdornment';
import Button from '@mui/material/Button';
import { useFormik } from 'formik';
import { registerPageSchema } from '../schemas/RegisterPageSchema';
import loginPageService from '../services/LoginPageService';
import { useDispatch } from 'react-redux';
import { setCurrentUser, setLoading } from '../redux/appSlice';
import type { UserType } from '../types/Types';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

interface CheckUserType {
    result: boolean,
    currentUser: UserType | null
}
function LoginPage() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const checkUser = (userList: UserType[], username: string, password: string): CheckUserType => {
        const response: CheckUserType = { result: false, currentUser: null }
        userList.forEach((user: UserType) => {
            if (user.username === username && user.password === password) {
                response.result = true;
                response.currentUser = user;
            }
        })
        return response;
    }
    const submit = async (values: any, actions: any) => {
        try {
            dispatch(setLoading(true));
            const response: UserType[] = await loginPageService.login();
            if (response) {
                const checkUserResponse: CheckUserType = checkUser(response, values.username, values.password);
                if (checkUserResponse && checkUserResponse.currentUser) {
                    dispatch(setCurrentUser(checkUserResponse.currentUser));
                    localStorage.setItem('currentUser', JSON.stringify(checkUserResponse.currentUser));
                    navigate('/');
                } else {
                    toast.error('Username or password is incorrect!');
                }
            }
        } catch (error) {
            toast.error('An error occurred while logging in!');
        } finally {
            dispatch(setLoading(false));
        }
    }
    const { values, handleSubmit, handleChange, errors, resetForm } = useFormik({
        initialValues: {
            username: '',
            password: ''
        },
        onSubmit: submit,
        validationSchema: registerPageSchema
    });
    const clear = () => {
        resetForm();
    }
    return (
        <div className='login'>
            <div className='main'>
                <form onSubmit={handleSubmit}>
                    <div className='form-div'>
                        <TextField
                            sx={{ width: '300px', marginBottom: '25px' }}
                            id="username"
                            placeholder='UserName'
                            value={values.username}
                            onChange={handleChange}
                            slotProps={{
                                input: {
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <FaUser />
                                        </InputAdornment>
                                    ),
                                },
                            }}
                            variant="standard"
                            helperText={errors.username && <span style={{ color: 'red' }}> {errors.username}</span>}
                        />
                        <TextField
                            sx={{ width: '300px', marginBottom: '25px' }}
                            id="password"
                            type='password'
                            value={values.password}
                            onChange={handleChange}
                            placeholder='Password'
                            slotProps={{
                                input: {
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <FaLock />
                                        </InputAdornment>
                                    ),
                                },
                            }}
                            variant="standard"
                            helperText={errors.password && <span style={{ color: 'red' }}> {errors.password} </span>}
                        />

                        <div>
                            <Button size='small' sx={{ textTransform: 'none', height: '28px', marginRight: '10px', backgroundColor: 'brown' }} type='submit' variant='contained'>LogIn</Button>
                            <Button onClick={clear} size='small' sx={{ textTransform: 'none', height: '28px', backgroundColor: 'black' }} variant='contained'>Clear</Button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default LoginPage