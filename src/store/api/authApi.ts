import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { setUser } from '../slices/authSlice';
import baseQueryWithReauth from './baseApi';

interface User {
    email: string
}
export const AuthApi = createApi({
    reducerPath: "authApi",
    baseQuery:baseQueryWithReauth,
    endpoints: (builder) => ({
        SignUp: builder.mutation({
            query: (body) => ({
                url: "auth/register",
                method: "POST",
                body
            })
        }),

        SignIn: builder.mutation({
            query: (body) => ({
                url: "auth/login",
                method: "POST",
                body
            }),
        }),

        Profile: builder.query<User, void>({
            query: () => "user/profile",
        }),

        LogOut:builder.mutation<void, void>({
            query: () => ({
                url: "auth/logout",
                method: "POST",             
            })
        }),
        })

    })


export const { useSignInMutation, useSignUpMutation, useProfileQuery, useLogOutMutation } = AuthApi;