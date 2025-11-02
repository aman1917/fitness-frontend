import React, { useContext, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { Button, Box } from "@mui/material";
import { AuthContext } from "react-oauth2-code-pkce";
import { useDispatch } from "react-redux";
import { setCredentials } from "./store/authSlice";
import ActivityForm from "./components/ActivityForm";
import ActivityList from "./components/ActivityList";
import ActivityDetails from "./components/ActivityDetails";

// ✅ Simple page combining the form and list
const ActivitiesPage = () => (
  <Box sx={{ p: 2, border: "1px dashed grey" }}>
    <ActivityForm />
    <ActivityList />
  </Box>
);

const App = () => {
  const { token, tokenData, logIn, logOut } = useContext(AuthContext);
  const dispatch = useDispatch();

  // ✅ Store token and user info in Redux when available
  useEffect(() => {
    if (token) {
      dispatch(setCredentials({ token, user: tokenData }));
    }
  }, [token, tokenData, dispatch]);

  return (
    <Router>
      <Routes>
        {/* Public route: login screen */}
        {!token && (
          <Route
            path="/"
            element={
              <Box textAlign="center" mt={4}>
                <Button variant="contained" color="primary" onClick={logIn}>
                  LOGIN
                </Button>
              </Box>
            }
          />
        )}

        {/* Protected routes: shown only when logged in */}
        {token && (
          <>
            {/* Redirect root to activities */}
            <Route path="/" element={<Navigate to="/activities" replace />} />

            {/* Activity pages */}
            <Route path="/activities" element={<ActivitiesPage />} />
            <Route path="/activities/:id" element={<ActivityDetails />} />

            {/* Optional logout page */}
            <Route
              path="/logout"
              element={
                <Box textAlign="center" mt={4}>
                  <h2>Welcome, {tokenData?.name || "User"}!</h2>
                  <Button variant="outlined" color="secondary" onClick={logOut}>
                    LOGOUT
                  </Button>
                </Box>
              }
            />
          </>
        )}

        {/* Fallback: redirect to root */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
};

export default App;
