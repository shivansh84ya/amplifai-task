import React, { useState } from "react";
import { styled, useTheme } from "@mui/material/styles";
import Box from "@mui/material/Box";
import MuiDrawer from "@mui/material/Drawer";
import MuiAppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import CssBaseline from "@mui/material/CssBaseline";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import InboxIcon from "@mui/icons-material/MoveToInbox";
import MailIcon from "@mui/icons-material/Mail";
import { Link, useLocation } from "react-router-dom";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";


const drawerWidth = 240;

const openedMixin = (theme) => ({
    width: drawerWidth,
    transition: theme.transitions.create("width", {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.enteringScreen,
    }),
    overflowX: "hidden",
});

const closedMixin = (theme) => ({
    transition: theme.transitions.create("width", {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.leavingScreen,
    }),
    overflowX: "hidden",
    width: `calc(${theme.spacing(7)} + 1px)`,
    [theme.breakpoints.up("sm")]: {
        width: `calc(${theme.spacing(8)} + 1px)`,
    },
});

const DrawerHeader = styled("div")(({ theme }) => ({
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-end",
    padding: theme.spacing(0, 1),
    ...theme.mixins.toolbar,
}));

const AppBar = styled(MuiAppBar, {
    shouldForwardProp: (prop) => prop !== "open",
})(({ theme, open }) => ({
    zIndex: theme.zIndex.drawer + 1,
    transition: theme.transitions.create(["width", "margin"], {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.leavingScreen,
    }),
    ...(open && {
        marginLeft: drawerWidth,
        width: `calc(100% - ${drawerWidth}px)`,
        transition: theme.transitions.create(["width", "margin"], {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.enteringScreen,
        }),
    }),
}));

const Drawer = styled(MuiDrawer, {
    shouldForwardProp: (prop) => prop !== "open",
})(({ theme, open }) => ({
    width: drawerWidth,
    flexShrink: 0,
    whiteSpace: "nowrap",
    boxSizing: "border-box",
    ...(open && {
        ...openedMixin(theme),
        "& .MuiDrawer-paper": openedMixin(theme),
    }),
    ...(!open && {
        ...closedMixin(theme),
        "& .MuiDrawer-paper": closedMixin(theme),
    }),
}));

export default function Sidebar() {
    const theme = useTheme();
    const [open, setOpen] = useState(false);
    const location = useLocation();

    const handleDrawerOpen = () => setOpen(true);
    const handleDrawerClose = () => setOpen(false);

    // Dynamic page titles
    const getTitle = () => {
        switch (location.pathname) {
            case "/dashboard":
                return "Dashboard";
            case "/companies":
                return "List of Companies";
            case "/reports":
                return "Reports";
            case "/settings":
                return "Settings";
            default:
                return "Dashboard";
        }
    };

    return (
        <Box sx={{ display: "flex" }}>
            <CssBaseline />
        <AppBar position="fixed" open={open}>
  <Toolbar style={{ backgroundColor: "white", color: "black", display: "flex", justifyContent: "space-between" }}>
    {/* Left side (Menu + Title) */}
    <Box sx={{ display: "flex", alignItems: "center" }}>
      <IconButton
        color="inherit"
        onClick={handleDrawerOpen}
        edge="start"
        sx={{ marginRight: 2, ...(open && { display: "none" }) }}
      >
        <MenuIcon />
      </IconButton>
      <Typography variant="h6" noWrap>
        {getTitle()}
      </Typography>
    </Box>

    {/* Right side (Icons + Button) */}
    <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
      {/* Quben Infra */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        
        {/* <Typography variant="body2" sx={{ fontWeight: 500 }}>
          Quben Infra
        </Typography> */}
      </Box>

      {/* Notification Bell */}
      <IconButton color="inherit">
        <span role="img" aria-label="notification">
          🔔
        </span>
        {/* Or use MUI Icon */}
        {/* <NotificationsIcon /> */}
      </IconButton>

      {/* AI Chat Button */}
      <Box
        component="button"
        sx={{
          border: "1px solid #f0c14b",
          borderRadius: "20px",
          padding: "4px 12px",
          backgroundColor: "#fff7e6",
          color: "#333",
          fontSize: "0.85rem",
          cursor: "pointer",
          "&:hover": { backgroundColor: "#ffecb3" },
        }}
      >
        ✨ AI Chat
      </Box>
    </Box>
  </Toolbar>
</AppBar>


            <Drawer
                variant="permanent"
                open={open}
                sx={{
                    backgroundColor: "black",
                    color: "white",
                    "& .MuiDrawer-paper": {
                        backgroundColor: "black",
                        color: "white",
                    },
                }}
            >
                <DrawerHeader>
                    <IconButton onClick={handleDrawerClose} sx={{ color: "white" }}>
                        {theme.direction === "rtl" ? <ChevronRightIcon /> : <ChevronLeftIcon />}
                    </IconButton>
                </DrawerHeader>
                <Divider sx={{ borderColor: "rgba(255,255,255,0.2)" }} />

                <List sx={{ display: "flex", flexDirection: "column", height: "100%" }}>
                    {[
                        { text: "Dashboard", path: "/dashboard", icon: <InboxIcon /> },
                        { text: "Companies", path: "/companies", icon: <MailIcon /> },
                        { text: "Reports", path: "/reports", icon: <InboxIcon /> },
                        { text: "Profile", path: "/profile", bottom: true, icon: <AccountCircleIcon /> }, // ✅ Profile
                    ].map((item) => (
                        <ListItem
                            key={item.text}
                            disablePadding
                            sx={{
                                display: "block",
                                ...(item.bottom && { mt: "auto" }), // Push Profile to bottom
                            }}
                        >
                            <ListItemButton
                                component={Link}
                                to={item.path}
                                sx={{
                                    minHeight: 48,
                                    px: 2.5,
                                    justifyContent: open ? "initial" : "center",
                                }}
                            >
                                <ListItemIcon
                                    sx={{
                                        minWidth: 0,
                                        mr: open ? 3 : "auto",
                                        justifyContent: "center",
                                        color: "white",
                                    }}
                                >
                                    {item.icon}
                                </ListItemIcon>
                                <ListItemText primary={item.text} sx={{ opacity: open ? 1 : 0 }} />
                            </ListItemButton>
                        </ListItem>
                    ))}
                </List>
            </Drawer>


            <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
                <DrawerHeader />
                {/* Dynamic Page Content Goes Here */}
            </Box>
        </Box>
    );
}
