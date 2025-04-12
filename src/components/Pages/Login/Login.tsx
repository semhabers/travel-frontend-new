import React, {JSX, useState} from 'react';
import {Alert, AlertColor, Button, Paper, TextField} from "@mui/material";
import Typography from "@mui/material/Typography";
import {Link, useNavigate} from "react-router-dom";
import {useAuth} from "../../../context/auth/AuthContext";

export interface ILoginForm {
    email: string,
    password: string,
}

export interface ISnackbarProps {
    message: string,
    variant: AlertColor
}

type State = {
    loginForm: ILoginForm,
    snackbar: ISnackbarProps
}

const Login = (): JSX.Element => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const authContext = useAuth();

    const navigate = useNavigate();

    const login = async () => {
        await authContext.value.login(email, password);

        navigate("/journeys");
    }

    return (
            <Paper
                style={{
                    display: "grid",
                    gridRowGap: "20px",
                    padding: "20px",
                    margin: "10px 300px"
                }}>
                <Typography variant="h4">Inloggen</Typography>
                <TextField name="email" label="Email" value={email} onChange={(e) => {

                    setEmail(e.target.value);


                }}/>
                <TextField name="name" label="Wachtwoord" type="password" value={password} onChange={(e) => {

                    setPassword(e.target.value);
                }}/>
                <Button onClick={login}>Login</Button>
                <Typography sx={{
                    textAlign: "center"
                }}>Nog geen account? Klik <Link to="/register">hier</Link> om een account aan te maken</Typography>
            </Paper>
        );
}

export default Login;