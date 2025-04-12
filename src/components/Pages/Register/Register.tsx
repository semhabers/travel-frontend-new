import React, { JSX } from 'react';
import {Alert, AlertColor, Button, Paper, TextField} from "@mui/material";
import Typography from "@mui/material/Typography";
import {Snackbar} from "@mui/material";
import {Link} from "react-router-dom";
import fetchApi from '../../../data/fetch';

export interface IRegistrationForm {
    name: string,
    email: string,
    password: string,
}

export interface ISnackbarProps {
    message: string,
    variant: AlertColor
}

type State = {
    registrationForm: IRegistrationForm,
    snackbar: ISnackbarProps
}

export default class Register extends React.Component<{}, State> {
    constructor(props: State) {
        super(props);
        this.state = {
            registrationForm: {
                name: "",
                email: "",
                password: ""
            },
            snackbar: {
                message: "",
                variant: "success"
            },
        };
    }

    register = async (): Promise<void> => {
        try {
            const request: Response = await fetchApi('http://127.0.0.1:8000/api/auth/register', 'POST', this.state.registrationForm, null);

            if (request.status !== 200) {

                this.setState(prevState => {
                    let snackbar: ISnackbarProps = {...prevState.snackbar};
                    snackbar.message = "Er is iets fout gegaan, probeer het opnieuw";
                    snackbar.variant = "error";
                    return {snackbar};
                })
                return;
            }

            this.setState(prevState => {
                let snackbar: ISnackbarProps = {...prevState.snackbar};
                snackbar.message = "Registratie succesvol";
                snackbar.variant = "success";
                return {snackbar};
            })
        }
        catch (e){
            this.setState(prevState => {
                let snackbar: ISnackbarProps = {...prevState.snackbar};
                snackbar.message = "Er is iets fout gegaan, probeer het opnieuw";
                snackbar.variant = "error";
                return {snackbar};
            })
        }
    }
    render(): JSX.Element{
        return (
            <Paper
                style={{
                    display: "grid",
                    gridRowGap: "20px",
                    padding: "20px",
                    margin: "10px 300px"
                }}>
                <Typography variant="h4">Registratie</Typography>
                <TextField name="name" label="Naam" value={this.state.registrationForm.name} onChange={(e) => {
                    this.setState(prevState => {
                        let registrationForm: IRegistrationForm = {...prevState.registrationForm};
                        registrationForm.name = e.target.value;
                        return {registrationForm};
                    })
                }}/>
                <TextField name="email" label="Email" value={this.state.registrationForm.email} onChange={(e) => {
                    this.setState(prevState => {
                        let registrationForm: IRegistrationForm = {...prevState.registrationForm};
                        registrationForm.email = e.target.value;
                        return {registrationForm};
                    })
                }}/>
                <TextField name="name" label="Wachtwoord" type="password" value={this.state.registrationForm.password} onChange={(e) => {
                    this.setState(prevState => {
                        let registrationForm: IRegistrationForm = {...prevState.registrationForm};
                        registrationForm.password = e.target.value;
                        return {registrationForm};
                    })
                }}/>
                <Button onClick={this.register}>Registreer</Button>
                <Typography sx={{
                    textAlign: "center"
                }}>Al een account? Klik <Link to="/login">hier</Link> om in te loggen</Typography>
                <Snackbar open={this.state.snackbar.message.length > 0}>
                    <Alert severity={this.state.snackbar.variant} sx={{width: "100%"}}>{this.state.snackbar.message}</Alert>
                </Snackbar>
            </Paper>
        );
    }
}