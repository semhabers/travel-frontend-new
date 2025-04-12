import {Route, Routes} from "react-router-dom";
import Home from "../Pages/Home/Home";
import NoMatch from "../Pages/NoMatch/NoMatch";
import Login from "../Pages/Login/Login";
import Register from "../Pages/Register/Register";
import {JourneyOverview} from "../Pages/Journey/JourneyOverview";
import {ProtectedRoute} from "./ProtectedRoute";
import React from "react";
import {JourneyPage} from "../Pages/Journey/JourneyPage";
import {AddJourneyForm} from "../Pages/Journey/AddJourneyForm";

function Routing(): React.ReactElement<any, string | React.JSXElementConstructor<any>> | null{
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="*" element={<NoMatch />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/journeys" element={<ProtectedRoute/>}>
                <Route path="/journeys" element={<JourneyOverview/>} />
                <Route path="/journeys/create" element={<AddJourneyForm/>} />
                <Route path="/journeys/:id" element={<JourneyPage/>} />
            </Route>
        </Routes>
    );
}

export default Routing;