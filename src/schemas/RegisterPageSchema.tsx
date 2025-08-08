import * as yup from 'yup';
export const registerPageSchema = yup.object().shape({
    username: yup.string().required('Username cannot be empty!'),
    password: yup.string().required('Password cannot be empty!')
})