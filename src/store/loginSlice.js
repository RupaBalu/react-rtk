
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    users: ['admin', 'manager', 'endUser'],
    loginData: 'None'
}

const loginSlice = createSlice({
    name: 'login',
    initialState,
    reducers : {
        userlogin:(state, action) => {
            state.loginData = action.payload;
        }
    }
});

export const { userlogin } = loginSlice.actions;
export default loginSlice.reducer;

