import React, { useState, useEffect } from "react";
import { TextField, Button, Paper, Typography, Box } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { createPost, updatePost } from "../../actions/posts";

const Form = ({ currentId, setCurrentId }) => {
  const [postData, setPostData] = useState({
    title: "",
    message: "",
    creator: "",
    tags: "",
    selectedFile: "",
  });

  const post = useSelector((state) =>
    currentId ? state.posts.find((p) => p._id === currentId) : null
  );

  const dispatch = useDispatch();

  useEffect(() => {
    if (post) {
      setPostData({
        ...post,
        tags: Array.isArray(post.tags) ? post.tags.join(", ") : post.tags, // ✅ convert array → string
      });
    }
  }, [post]);

  // Convert file to base64 string
  const convertToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (file) {
      const base64 = await convertToBase64(file);
      setPostData({ ...postData, selectedFile: base64 });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const dataToSend = {
      ...postData,
      tags:
        typeof postData.tags === "string"
          ? postData.tags.split(",").map((tag) => tag.trim())
          : postData.tags, // ✅ string → array (only if needed)
    };

    if (currentId) {
      dispatch(updatePost(currentId, dataToSend));
    } else {
      dispatch(createPost(dataToSend));
    }

    clear();
  };

  const clear = () => {
    setCurrentId(null);
    setPostData({
      title: "",
      message: "",
      creator: "",
      tags: "",
      selectedFile: "",
    });
  };

  return (
    <Paper
      elevation={6}
      sx={{
        padding: 3,
        borderRadius: 3,
        background: "rgba(255, 255, 255, 0.85)",
        backdropFilter: "blur(10px)",
      }}
    >
      <Typography variant="h6" align="center" gutterBottom>
        {currentId ? "Edit Post" : "Create Post"}
      </Typography>

      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{ display: "flex", flexDirection: "column", gap: 2 }}
      >
        <TextField
          label="Title"
          variant="outlined"
          value={postData.title}
          onChange={(e) => setPostData({ ...postData, title: e.target.value })}
          required
        />

        <TextField
          label="Message"
          variant="outlined"
          multiline
          rows={3}
          value={postData.message}
          onChange={(e) => setPostData({ ...postData, message: e.target.value })}
          required
        />

        <TextField
          label="Creator"
          variant="outlined"
          value={postData.creator}
          onChange={(e) => setPostData({ ...postData, creator: e.target.value })}
          required
        />

        <TextField
          label="Tags (comma separated)"
          variant="outlined"
          value={postData.tags}
          onChange={(e) => setPostData({ ...postData, tags: e.target.value })}
        />

        <Button variant="contained" component="label">
          Upload Image
          <input type="file" hidden accept="image/*" onChange={handleFileUpload} />
        </Button>

        {postData.selectedFile && (
          <img
            src={postData.selectedFile}
            alt="Preview"
            style={{ marginTop: "10px", borderRadius: "10px", maxHeight: "200px" }}
          />
        )}

        <Button
          type="submit"
          variant="contained"
          sx={{
            background: "linear-gradient(135deg, #6a11cb, #2575fc)",
            color: "white",
            fontWeight: "bold",
            borderRadius: 2,
            "&:hover": {
              background: "linear-gradient(135deg, #5a0eb5, #1e63d6)",
            },
          }}
        >
          {currentId ? "Update" : "Submit"}
        </Button>
        <Button onClick={clear} color="secondary" variant="outlined">
          Clear
        </Button>
      </Box>
    </Paper>
  );
};

export default Form;
