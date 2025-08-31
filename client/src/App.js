import React, { useEffect, useState } from "react";
import {
  Container,
  AppBar,
  Typography,
  Grow,
  Grid,
  Box,
} from "@mui/material";
import { useDispatch } from "react-redux";
import { getPosts } from "./actions/posts";
import Posts from "./components/Posts/Posts";
import Form from "./components/Form/Form";
import memories from "./images/memories.png";
import styles from "./styles";

const App = () => {
  const [currentId, setCurrentId] = useState(null);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getPosts());
  }, [dispatch]);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #1e293b, #0f172a)", // darker professional gradient
        padding: "20px 0",
      }}
    >
      <Container maxWidth="lg">
        {/* AppBar */}
        <AppBar
          position="static"
          color="inherit"
          sx={{
            ...styles.appBar,
            background:
              "linear-gradient(90deg, #6d4be9ff 0%, #2c2fd9ff 100%)",
            borderRadius: 2,
            boxShadow: 3,
          }}
        >
          <Typography
            variant="h2"
            align="center"
            sx={{ ...styles.heading, color: "#fff" }}
          >
            MomentHub
          </Typography>
          <img src={memories} alt="memories" height="60" style={styles.image} />
        </AppBar>

        {/* Content */}
        <Grow in>
          <Container>
            <Grid container spacing={3}>
              <Grid item xs={12} md={8}>
                <Posts setCurrentId={setCurrentId} />
              </Grid>
              <Grid item xs={12} md={4}>
                <Form currentId={currentId} setCurrentId={setCurrentId} />
              </Grid>
            </Grid>
          </Container>
        </Grow>
      </Container>
    </Box>
  );
};

export default App;
