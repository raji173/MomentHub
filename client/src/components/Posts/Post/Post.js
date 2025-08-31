import React from "react";
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  CardActions,
  Button,
} from "@mui/material";
import { useDispatch } from "react-redux";
import { deletePost, likePost } from "../../../actions/posts";

const Post = ({ post, setCurrentId }) => {
  const dispatch = useDispatch();

  return (
    <Card sx={{ borderRadius: 3, boxShadow: 3 }}>
      {post.selectedFile && (
        <CardMedia
          component="img"
          height="200"
          image={post.selectedFile}
          alt={post.title}
        />
      )}
      <CardContent>
        <Typography variant="h6">{post.creator}</Typography>
        <Typography variant="body2" color="text.secondary">
          {new Date(post.createdAt).toLocaleString()}
        </Typography>
        <Typography variant="body1" sx={{ marginTop: 1 }}>
          {post.message}
        </Typography>
        {post.tags?.length > 0 && (
          <Typography variant="body2" color="primary">
            {post.tags.map((tag) => `#${tag} `)}
          </Typography>
        )}
      </CardContent>
      <CardActions>
        <Button size="small" onClick={() => dispatch(likePost(post._id))}>
  👍 Like {post.likeCount || 0}
</Button>

        <Button
          size="small"
          color="primary"
          onClick={() => setCurrentId(post._id)}
        >
          ✏️ Edit
        </Button>
        <Button
          size="small"
          color="error"
          onClick={() => dispatch(deletePost(post._id))}
        >
          🗑️ Delete
        </Button>
      </CardActions>
    </Card>
  );
};

export default Post;
