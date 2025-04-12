import {Journey} from "./JourneyOverview";
import {Card, CardMedia} from "@mui/material";
import Typography from "@mui/material/Typography";

interface JourneyCardProps {
    journey: Journey
}

export const JourneyCard = ({journey}: JourneyCardProps) => {
    return (<div>
        <Card>
            <CardMedia   component="img" image={"http://127.0.0.1:8000/storage/"+journey.image?.filename}/>
            <Typography>{journey.name}</Typography>
            <Typography>{journey.description}</Typography>
            
        </Card>
    </div>);
}