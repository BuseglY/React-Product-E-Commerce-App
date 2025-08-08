import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { ProductType, UserType } from '../types/Types'


export interface AppSliceType {
    currentUser: UserType | null,
    loading: boolean,
    drawer: boolean,
    products: ProductType[],
}
const initialState: AppSliceType = {
    currentUser: null,
    loading: false,
    drawer: false,
    products: []
}
const appSlice = createSlice({
    name: 'app',
    initialState,
    reducers: {
        setLoading: (state: AppSliceType, actions: PayloadAction<boolean>) => {
            state.loading = actions.payload;
        },
        setDrawer: (state: AppSliceType, action: PayloadAction<boolean>) => {
            state.drawer = action.payload;
        },
        setCurrentUser: (state: AppSliceType, actions: PayloadAction<UserType | null>) => {
            state.currentUser = actions.payload;
        },
        setProducts: (state: AppSliceType, actions: PayloadAction<ProductType[]>) => {
            state.products = actions.payload;
        },
        filterProducts: (state: AppSliceType, actions: PayloadAction<string>) => {
            const tempList: ProductType[] = [];
            state.products.map((product: ProductType) => {
                if (product.title.toLowerCase().includes(actions.payload.toLowerCase())) {
                    tempList.push(product);
                }
            })
            state.products = [...tempList];
        },
        updateBalance: (state: AppSliceType, action: PayloadAction<UserType>) => {
            const user: UserType = {
                ...action.payload
            }
            state.currentUser = user;
            localStorage.setItem('currentUser', JSON.stringify(state.currentUser));
        }
    }
})
export const { setLoading, setCurrentUser, setProducts, filterProducts, setDrawer, updateBalance } = appSlice.actions

export default appSlice.reducer