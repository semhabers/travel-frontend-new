import IconButton from "@mui/material/IconButton";
import {AccountCircle} from "@mui/icons-material";
import {Menu, MenuItem} from "@mui/material";
import * as React from "react";
import {IUser} from "../../data/auth/auth";
import {useContext} from "react";
import {AuthContext, IAuthContext} from "../../context/auth/AuthContext";
import {useNavigate} from "react-router-dom";

export const ProfileIcon = ({logout}: any) => {
    const navigation = useNavigate();
    const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);

    const authContext = useContext<IAuthContext>(AuthContext);

    const handleMenu = (event: React.MouseEvent<HTMLElement>) => {
        event.preventDefault();
        setAnchorEl(event.currentTarget);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
    };


    return (<div>
        <IconButton
            size="large"
            aria-label="account of current user"
            aria-controls="menu-appbar"
            aria-haspopup="true"
            onClick={handleMenu}
            color="inherit"
        >
            <AccountCircle />
        </IconButton>
        <Menu
            id="menu-appbar"
            anchorEl={anchorEl}

            anchorOrigin={{
                vertical: 'top',
                horizontal: 'right',
            }}
            keepMounted
            transformOrigin={{
                vertical: 'top',
                horizontal: 'right',
            }}
            open={Boolean(anchorEl)}
            onClose={handleMenuClose}
        >
            <MenuItem onClick={handleMenuClose}>{authContext.value.user?.name}</MenuItem>
            <MenuItem onClick={() => {
                logout();
                navigation('/login')
                handleMenuClose();
            }}>Logout</MenuItem>
        </Menu>
    </div>);
}