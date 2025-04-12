import {createContext, useContext, useEffect, useMemo, useState} from "react";
import {useNavigate, useNavigation} from "react-router-dom";
import {getAuthenticatedUser, IUser, Login} from "../../data/auth/auth";

export interface IValue {
    user: IUser | null | undefined,
    logout: () => void,
    login: (email: string, password: string) => void
}

export interface IAuthContext {
    value: IValue
}

export const AuthContext = createContext<IAuthContext>({value: {
    user: null, logout: () => {}, login: () => {}
    }});

export const AuthProvider = ({ children }: any)=> {
    const [user, setUser] = useState<IUser>();

    useEffect(()=> {
        if(!user) {
            const auth = getAuthenticatedUser().then((res) => {
                setUser(res.user);
            })
        }
    }, []);

    const logout = (): void => {
        localStorage.removeItem("token");
        setUser(undefined);
    }

    const login = async (email: string, password: string) => {
        const response = await Login(email, password);

        setUser(response);
    }

    const value = useMemo(
        () => ({
            user: user,
            logout: logout,
            login: login
        }),
        [user]
    );
    return <AuthContext.Provider value={{value}}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
    return useContext<IAuthContext>(AuthContext);
};