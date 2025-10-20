import {createApi,fetchBaseQuery} from '@reduxjs/toolkit/query/react';

export const api = createApi({
    reducerPath: "registrationApi",
    baseQuery: fetchBaseQuery({baseUrl: 'http://localhost:8080'}),

    endpoints:(builder)=>({
        register: builder.mutation({
            query: (data) => ({
                url:'/post/form',
                method:'POST',
                body: data,
            })
        }),
        login: builder.mutation({
            query: (data)=> ({
                url : '/login',
                method: 'POST',
                body: data,
            })
        })
    })

})

export const {useRegisterMutation, useLoginMutation} = api;