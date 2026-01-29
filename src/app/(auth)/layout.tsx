//its kind of a wrapper for auth pages like login and register
"use client";

import { useAuthStore } from "@/store/Auth";
import { useRouter } from "next/router";
import React from "react";

const Layout = ({children}: {children: React.ReactNode})=>{
    const {session} = useAuthStore(); //chexk if user is logged in
    const router = useRouter();

    React.useEffect(()=>{   //if session exists, redirect to home
        if(session){
            router.push("/");
        }
    },[session, router])

    if(session){
        return null; //if logged in, dont show anything
    }

    return (  //if not logged in, show the children
        <div className="">
            <div className="">{children}</div>
        </div>
    )
}

export default Layout;