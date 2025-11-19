import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import api from "../api";

export default function CreatePost() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("");
  const [tags, setTags] = useState("");
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const id = params.get("id");

  useEffect(() => {
    if (id) {
      api.get(`/posts/${id}`).then((res) => {
        const p = res.data;
        setTitle(p.title);
        setContent(p.content);
        setCategory(p.category || "");
        setTags((p.tags || []).join(","));
      });
    }
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const body = { title, content, category, tags: tags.split(",").map(t => t.trim()) };
    if (id) await api.put(`/posts/${id}`, body);
    else await api.post("/posts", body);
    navigate("/posts");
  };

  return (
    <form onSubmit={handleSubmit} style={{ padding: "20px" }}>
      <h2>{id ? "Edit Post" : "Create Post"}</h2>
      <input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} /><br />
      <input placeholder="Category" value={category} onChange={(e) => setCategory(e.target.value)} /><br />
      <input placeholder="Tags (comma separated)" value={tags} onChange={(e) => setTags(e.target.value)} /><br />
      <textarea placeholder="Content" value={content} onChange={(e) => setContent(e.target.value)} rows="5" /><br />
      <button type="submit">{id ? "Update" : "Create"}</button>
    </form>
  );
}
