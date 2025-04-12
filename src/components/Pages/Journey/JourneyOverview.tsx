import React, {JSX, useEffect, useState} from 'react';
import fetchApi from "../../../data/fetch";
import {ISnackbarProps} from "../Login/Login";
import {Alert, Snackbar, Link, Button, Grid} from "@mui/material";
import {JourneyCard} from "./JourneyCard";
import {Spinner} from "../../ReusableComponents/Spinner";

type Image = {
    id: string,
    filename: string
}

export type Journey = {
    id: string
    name: string,
    description: string,
    image?: Image
}

interface IJourneys {
    journeys: Journey[]
}

export const  JourneyOverview: React.FC = (): JSX.Element => {
    const [journeys, setJourneys] = useState<IJourneys>();

    const [loading, setLoading] = useState<boolean>(true);

    const token = localStorage.getItem('token');

    const [snackbar, setSnackbar] = useState<ISnackbarProps>();

    useEffect(() => {
        if(!journeys) {
            fetchApi('http://127.0.0.1:8000/api/journey', 'GET', null, token)
                .then(async (response) => {
                    if (response.status != 200) {
                        setSnackbar({
                            message: "er is iets fout gegaan",
                            variant: "error"
                        });
                        return;
                    }

                    const data = await response.json();

                    if (!journeys) {
                        setJourneys({journeys: data});
                        setLoading(false);
                    }
                })
                .catch((error) => {
                    setSnackbar({
                        message: "er is iets fout gegaan",
                        variant: "error"
                    });
                })
        }
    }, [journeys, token]);

    return (
        <div>
            {loading ? <Spinner /> :
            <div>
                <Button>
                    <Link underline="none" href={"/journeys/create"}>+ Voeg een reis toe</Link>
                </Button>
                <div>
                    {(!journeys ||!journeys.journeys || journeys?.journeys.length <1) ? <div>
                        Geen reizen gevonden
                    </div> :
                        <div>
                            <Grid container width="100%" direction={"row"}>
                            {journeys.journeys.map(function(journey: Journey){
                                return (
                                        <Link key={journey.id} underline="none" href={"/journeys/" + journey.id} >
                                            <JourneyCard   journey={journey} />
                                        </Link>);
                            })}
                            </Grid>
                        </div>
                    }
                </div>
                <div>
                    {snackbar ?
                    <Snackbar open={snackbar.message.length > 0}>
                        <Alert severity={snackbar.variant} sx={{width: "100%"}}>{snackbar.message}</Alert>
                    </Snackbar> : null}
                </div>
            </div>}
        </div>


    );
}