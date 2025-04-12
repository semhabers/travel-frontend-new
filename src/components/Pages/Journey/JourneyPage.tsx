import { JSX } from "react";
import {useParams} from "react-router-dom";
export const JourneyPage = (): JSX.Element => {
    const {id} = useParams();

    console.log("id", id);

    return (<div>
        
    </div>);
}