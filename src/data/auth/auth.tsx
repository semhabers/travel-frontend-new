import fetchApi from "../fetch";
import {ISnackbarProps} from "../../components/Pages/Login/Login";

export interface IUser{
    id: string;
    name: string;
    email: string;
    email_verified_at: string | null;
    created_at: string;
    updated_at: string;

}

export interface IAuthentication{
    authenticated: boolean;
    user: IUser | undefined;
}

export async function getAuthenticatedUser(): Promise<IAuthentication>{
    const defaultReturnObject: IAuthentication = {authenticated: false, user: undefined};

    const token: string | null = localStorage.getItem('token');

    if(!token){
        return defaultReturnObject;
    }

    const request: Response = await fetchApi('http://127.0.0.1:8000/api/auth/is-authenticated', 'GET',null, token);

    if(request.status !== 200){
        localStorage.removeItem("token");
        return defaultReturnObject;
    }

    const data = await request.json();

    const user = data.user;

    return {authenticated: true , user: user}
}

export async function Login(email: string, password: string){
    const data = {email: email, password: password};
    const request: Response = await fetchApi('http://127.0.0.1:8000/api/auth/login', 'POST', data, null);

    if (request.status !== 200) {
        return;
    }

    const json = await request.json();

    const token: string = json.auth?.token;

    localStorage.setItem("token", token);

    const user: IUser = json?.user;

    return user;
}