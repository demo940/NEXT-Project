import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "../store";
interface User{
    email:string
}
interface AuthState {
    user: User | null,
    isAuthenticated: boolean
}
const initialState: AuthState={
    user : null,
    isAuthenticated: false
}
const authSlice = createSlice({
    name:'auth',
    initialState,
    reducers:{
        setUser(state, action: PayloadAction<User>){
            state.user= action.payload,
            state.isAuthenticated= true
        }
    }
})

export const {setUser}  = authSlice.actions

export default authSlice.reducer

//Selectors (Selectors allow us to read the data from the store in a clean way
//in this way the component don't know the exact shape of the redux store
//so if we need to change the structure of store in future then we just need to chaneg the selectors unless in every component)

export const selectUser =(state: RootState)=>state.auth?.user
export const isAuthenticated =(state: RootState)=>state.auth?.isAuthenticated