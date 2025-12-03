import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'


const AuthApi = createApi({
    reducerPath: "authApi",
    baseQuery: fetchBaseQuery({
        baseUrl: 'http://localhost:3000/', 
        credentials: 'include', 
    }),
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
            })
        }),

        Profile: builder.query({
            query: () => "auth/profile"
        })

    })

})

export const { useSignInMutation, useSignUpMutation, useProfileQuery } = AuthApi;