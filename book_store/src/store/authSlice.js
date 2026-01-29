import { createSlice } from "@reduxjs/toolkit";


const initialState = {

    isLoggedIn: false,
    name: "user test"
}

const authSlice = createSlice({

    name: "auth",
    initialState,
    reducers: {

        logInOut: (state) => {

            state.isLoggedIn = !state.isLoggedIn
        }
    }
})


export const { logInOut} = authSlice.actions
export default authSlice.reducer