import { CircularProgress, Box } from "@mui/material";

export const Spinner = () => {
    return (
        <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh" }}>
            <CircularProgress />
        </Box>
    );
};

// export default Spinner;