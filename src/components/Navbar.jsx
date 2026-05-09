import React from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { logout } from "../services/authService";
import { AppBar, Toolbar, Typography, Button, Box, Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions, } from "@mui/material";

const Navbar = () => {
    const navigate = useNavigate();

    const [open, setOpen] = useState(false);

    const { role, user } = useContext(AuthContext);

    const handleLogout = async () => {
        try {
            await logout();
            setOpen(false);
            navigate("/");
        } catch (err) {
            console.error(err);
        }
    };

    return (<>
        <AppBar position="static">
            <Toolbar>
                {/* Logo / Title */}
                <Typography
                    variant="h5"
                    sx={{ flexGrow: 1, fontWeight: "bold" }}
                >
                    E-Commerce
                </Typography>

                {/* Links */}
                <Box sx={{ display: "flex", gap: 2 }}>
                    <Button
                        color="inherit"
                        component={Link}
                        to="/"
                    >
                        Home
                    </Button>

                    {role === "admin" && (
                        <Button
                            color="inherit"
                            component={Link}
                            to="/admin"
                        >
                            Add Product
                        </Button>
                    )}

                    {user ? (
                        <Button
                            color="inherit"
                            onClick={() => setOpen(true)}
                        >
                            Logout
                        </Button>
                    ) : (
                        <Button
                            color="inherit"
                            component={Link}
                            to="/login"
                        >
                            Login
                        </Button>
                    )}

                </Box>
            </Toolbar>
        </AppBar>
        {/* Logout Dialog */}
        <Dialog
            open={open}
            onClose={() => setOpen(false)}
        >
            <DialogTitle>
                Logout Confirmation
            </DialogTitle>

            <DialogContent>
                <DialogContentText>
                    Are you sure you want to logout?
                </DialogContentText>
            </DialogContent>

            <DialogActions>
                <Button
                    onClick={() => setOpen(false)}
                >
                    No
                </Button>

                <Button
                    color="error"
                    variant="contained"
                    onClick={handleLogout}
                >
                    Yes
                </Button>
            </DialogActions>
        </Dialog>
    </>
    );
};

export default Navbar;