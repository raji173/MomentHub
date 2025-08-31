import React from "react";
import { Grid } from "@mui/material";
import { useSelector } from "react-redux";
import Post from "./Post/Post";

const Posts = ({ setCurrentId }) => {
  const posts = useSelector((state) => state.posts);

  return (
    <Grid
      container
      spacing={3}
      sx={{ padding: 2 }}
      justifyContent="center"
    >
      {posts.map((post) => (
        <Grid
          item   // ✅ important: this makes the Grid act as an item
          key={post._id}
          xs={12}   // full width on mobile
          sm={6}    // 2 per row on tablets
          md={4}    // 3 per row on desktops
          lg={3}    // 4 per row on large screens
          display="flex"
        >
          <Post post={post} setCurrentId={setCurrentId} />
        </Grid>
      ))}
    </Grid>
  );
};

export default Posts;
