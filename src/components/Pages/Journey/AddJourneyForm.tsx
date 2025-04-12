import {Alert, Button, Input, Paper, Snackbar, TextField} from "@mui/material";
import Typography from "@mui/material/Typography";
import {Link, useNavigate} from "react-router-dom";
import React, {ChangeEvent, JSX, useState} from "react";
import {IRegistrationForm, ISnackbarProps} from "../Register/Register";
import {FileUpload} from "@mui/icons-material";
import fetchApi from "../../../data/fetch";
import {useAuth} from "../../../context/auth/AuthContext";
import axios from "axios";

export const AddJourneyForm = (): JSX.Element => {
    const [name, setName] = useState<string>("");

    const [description, setDescription] = useState<string>("");

    const [open, setOpen] = useState<boolean>(false);

    const [image, setImage] = useState<FileList>();

    const [snackbarMessage, setSnackbarMessage] = useState<string>();


    const navigate = useNavigate();

    const saveJourney = async () => {

        const formData = new FormData();
        formData.append("name", name);
        formData.append("description", description);
        if (image) {
            console.log("image", image[0]);
            formData.append("image", image[0], image[0].name);
        }
        // const formData = {
        //     name: name,
        //     description: description,
        //     image: image? image[0] : undefined
        // }

        try {
            const token = localStorage.getItem("token");

            console.log("formdata", formData);

            const request = await axios.postForm('http://127.0.0.1:8000/api/journey', formData, {
                headers: {
                    "Authorization": "Bearer " + token,
                    'Content-Type': 'multipart/form-data'
                },
                method: "POST",
                transformRequest: [
                    (data) => data,
                ]
            })

            if (request.status !== 200) {

                setSnackbarMessage("er is iets fout gegaan")
                setOpen(true);
                return;
            }
            else
            {
                console.log("response", await request);
            }

            navigate('/journeys')
        }
        catch (e){
            setSnackbarMessage("er is iets fout gegaan")
            setOpen(true)
        }
    }

    return (
        <Paper
            style={{
                display: "grid",
                gridRowGap: "20px",
                padding: "20px",
                margin: "10px 300px"
            }}>
            <Typography>
                <Link to="/journeys">
                    Terug
                </Link>
            </Typography>
            <Typography variant="h4">Voeg een reis toe</Typography>
            <TextField name="name" label="Naam*" value={name} onChange={(e) => {
                setName(e.target.value);
            }}/>
            <TextField name="description" label="Beschrijving*" value={description} onChange={(e) => {
                setDescription(e.target.value);
            }}/>
            <div>
                <Typography variant="button">Foto*</Typography>
                <Input type="file" onChange={(e: ChangeEvent<HTMLInputElement>) => {
                    console.log(e.target.files);
                    if(e.target.files) {
                        setImage(e.target.files);
                    }
                    else {
                        setImage(undefined)
                    }
                }} />
            </div>
            <Button onClick={saveJourney}>Voeg reis toe</Button>

            <Snackbar open={open}>
                <Alert severity="error" sx={{width: "100%"}}>{snackbarMessage}</Alert>
            </Snackbar>
        </Paper>
    );
}