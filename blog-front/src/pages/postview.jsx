import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import api from "../api";
import { useAuth } from "../App";

export default function PostView() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    api.get(`/posts/${id}`).then((res) => setPost(res.data));
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm("Delete post?")) return;
    await api.delete(`/posts/${id}`);
    navigate("/posts");
  };

  if (!post) return <p>Loading...</p>;
  const isAuthor = user && post.author && post.author._id === user._id;

  return (
    <div style={{ padding: "20px" }}>
      <h2>{post.title}</h2>
      <p>By {post.author?.username}</p>
      <p>{post.content}</p>
       <p>{post.category}</p>
       <p>{post.tags}<br/></p>
        <>
          <Link to={`/create?id=${post._id}`}>Edit</Link> |{" "}
          <button onClick={handleDelete}>Delete</button>
        </>
    
    </div>
  );
}
