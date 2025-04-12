import * as React from 'react';
import {styled, Theme, useTheme} from '@mui/material/styles';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import CssBaseline from '@mui/material/CssBaseline';
import MuiAppBar, { AppBarProps as MuiAppBarProps } from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import List from '@mui/material/List';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import {JSX} from "react";
import {ListItem, ListItemButton, ListItemText, Menu, MenuItem} from "@mui/material";
import {Link} from "react-router-dom";
import {useAuth} from "../../context/auth/AuthContext";
import {AccountCircle} from "@mui/icons-material";
import {ProfileIcon} from "./ProfileIcon";

interface AppBarProps extends MuiAppBarProps {
    open?: boolean;
}

interface RouteLinks {
    path: string;
    name: string;
}

const Layout = (props: any): JSX.Element => {
    const theme: Theme = useTheme();

    const [open, setOpen] = React.useState<boolean>(false);
    const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);

    const authContext = useAuth();

    const user = authContext.value.user;

    const logout = authContext.value.logout;

        let routes: RouteLinks[] = [
        {path: "/", name: "Home"},
    ];

    // og("user in layout", user);

    if(user && Object.keys(user).length > 0){
        routes.push(...[
            {path: "/journeys", name: "Dashboard"}
        ]);
    }
    else{
        routes.push(...[
            {path: "/login", name: "Login"},
            {path: "/register", name: "Registreer"}
        ])
    }

    const drawerWidth: number = 240;

    const handleDrawerOpen = (): void => {
        setOpen(true);
    }

    const handleDrawerClose = (): void => {
        setOpen(false);
    }

    const handleMenu = (event: React.MouseEvent<HTMLElement>) => {
        event.preventDefault();
        setAnchorEl(event.currentTarget);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
    };

    const Main = styled('main', { shouldForwardProp: (prop) => prop !== 'open' })<{
        open?: boolean;
    }>(({ theme, open }) => ({
        flexGrow: 1,
        padding: theme.spacing(3),
        transition: theme.transitions.create('margin', {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.leavingScreen,
        }),
        marginLeft: `-${drawerWidth}px`,
        ...(open && {
            transition: theme.transitions.create('margin', {
                easing: theme.transitions.easing.easeOut,
                duration: theme.transitions.duration.enteringScreen,
            }),
            marginLeft: 0,
        }),
    }));

    const AppBar = styled(MuiAppBar, {
        shouldForwardProp: (prop) => prop !== 'open',
    })<AppBarProps>(({theme, open}) => ({
        transition: theme.transitions.create(['margin', 'width'], {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.leavingScreen,
        }),
        ...(open && {
            width: `calc(100% - ${drawerWidth}px)`,
            marginLeft: `${drawerWidth}px`,
            transition: theme.transitions.create(['margin', 'width'], {
                easing: theme.transitions.easing.easeOut,
                duration: theme.transitions.duration.enteringScreen
            }),
        }),
    }))

    const DrawerHeader = styled('div')(({theme}) => ({
        display: 'flex',
        alignItems: 'center',
        padding: theme.spacing(0, 1),
        ...theme.mixins.toolbar,
        justifyContent: 'flex-end'
    }));

    const MenuItems = () => {
        return (
            <List>
                {routes.map((route: RouteLinks) => (
                    <ListItem key={route.name} disablePadding>
                        <ListItemButton>
                            <Link to={route.path}>
                                <ListItemText primary={route.name}/>
                            </Link>
                        </ListItemButton>
                    </ListItem>
                ))}
            </List>
        );
    }

    return (
            <Box sx={{ flexGrow: 1, display: 'flex' }}>
                <CssBaseline/>
                <AppBar position="fixed">
                    <Toolbar>
                        <IconButton
                            size="large"
                            edge="start"
                            color="inherit"
                            aria-label="menu"
                            sx={{ mr: 2 }}
                            onClick={handleDrawerOpen}
                        >
                            <MenuIcon />
                        </IconButton>
                        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                            Photos
                    </Typography>

                    {(user && Object.keys(user).length > 0) && (
                        <ProfileIcon logout={logout}/>
                    )}
                </Toolbar>
            </AppBar>
            <Drawer sx={{
                width: drawerWidth,
                flexShrink: 0,
                '& .MuiDrawer-paper': {
                    width: drawerWidth,
                    boxSizing: 'border-box'
                },
            }}
                    variant="persistent"
                    anchor="left"
                    open={open}
            >
                <DrawerHeader>
                    <IconButton onClick={handleDrawerClose}>
                        {theme.direction === 'ltr' ? <ChevronLeftIcon/> : <ChevronRightIcon/>}
                    </IconButton>
                </DrawerHeader>
                <Divider/>
                <MenuItems />
            </Drawer>
            <Main open={open}>
                <DrawerHeader/>
                {props.children}
            </Main>
        </Box>
    );
}

export default Layout;