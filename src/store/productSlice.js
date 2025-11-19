import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    productData: [
        {pName: 'Apple', price: 30},
        {pName: 'Mango', price: 20},
        {pName: 'Orangee', price: 40},
    ],
    cartData: [],
    totalData: 0,
    
}

const productSlice = createSlice({
    name: 'product',
    initialState,
    reducers: {
        purchase: (state, action) => {
            state.cartData = [...state.cartData, action.payload];
            state.totalData = state.totalData + parseInt(action.payload.price);
        },
        deleteItem: (state, action) => {
            state.cartData = state.cartData.filter((_, index) => index !== action.payload.index);
            state.totalData = state.totalData - parseInt(action.payload.price);
        }
    }
})

//export action and reducers like below 
export const {purchase, deleteItem} = productSlice.actions; 
export default productSlice.reducer;