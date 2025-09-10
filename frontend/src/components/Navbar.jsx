import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          Store Rating App
        </Typography>
        <Box>
          {user ? (
            <>
              {user.role === "ADMIN" && (
                <Button color="inherit" onClick={() => navigate("/admin")}>
                  Admin Dashboard
                </Button>
              )}
              {user.role === "STORE_OWNER" && (
                <Button
                  color="inherit"
                  onClick={() => navigate("/store-owner")}
                >
                  Store Dashboard
                </Button>
              )}
              <Button color="inherit" onClick={() => navigate("/stores")}>
                Stores
              </Button>
              <Button color="inherit" onClick={() => navigate("/profile")}>
                Profile
              </Button>
              <Button color="inherit" onClick={handleLogout}>
                Logout
              </Button>
            </>
          ) : (
            <>
              <Button color="inherit" onClick={() => navigate("/login")}>
                Login
              </Button>
              <Button color="inherit" onClick={() => navigate("/register")}>
                Register
              </Button>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
