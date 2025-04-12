import React, {Component, ReactElement, useContext, useEffect, useState} from "react";
import {Navigate, Outlet, Route, Routes} from "react-router-dom";
import {getAuthenticatedUser, IAuthentication, IUser} from "../../data/auth/auth";
import {AuthContext, IAuthContext} from "../../context/auth/AuthContext";
import {Spinner} from "../ReusableComponents/Spinner";

export const ProtectedRoute = (): ReactElement =>{
    console.log("auth");
    const token: string | null = localStorage.getItem("token");

    const authContext = useContext<IAuthContext>(AuthContext);

    const [isCheckingAuth, setIsCheckingAuth] = useState(true);
    useEffect(() => {
        if (authContext.value.user !== undefined) {
            setIsCheckingAuth(false);
        }
    }, [authContext.value.user]);

    if (isCheckingAuth) {
        return <Spinner />;
    }
    console.log(authContext.value.user);

    if (!token || !authContext.value.user) {
        setIsCheckingAuth(false);
        return <Navigate to="/login" />;
    }


    return <Outlet></Outlet>

}