import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getPosts,
  createPost,
  updatePost,
  deletePost,
} from "./services/postService";

function App() {
  const queryClient = useQueryClient();
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [editId, setEditId] = useState(null);

  const { data, isLoading, error } = useQuery({
    queryKey: ["posts"],
    queryFn: getPosts,
  });

  const createMutation = useMutation({
    mutationFn: createPost,
    onSuccess(newPost) {
      queryClient.setQueryData(["posts"], (old) => [newPost, ...old]);
      setTitle("");
      setBody("");
    },
  });

  const updateMutation = useMutation({
    mutationFn: updatePost,
    onSuccess(updated) {
      queryClient.setQueryData(["posts"], (old) =>
        old.map((p) => (p.id === updated.id ? updated : p))
      );
      setEditId(null);
      setTitle("");
      setBody("");
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deletePost,
    onSuccess(_, id) {
      queryClient.setQueryData(["posts"], (old) =>
        old.filter((p) => p.id !== id)
      );
    },
  });

  if (isLoading) {
    return <h1>Loading...</h1>;
  }

  if (error) {
    return <h1>Error!</h1>;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;

    if (editId) {
      updateMutation.mutate({ id: editId, title, body, userId: 1 });
    } else {
      createMutation.mutate({ title, body, userId: 1 });
    }
  }

  function handleEdit(post) {
    setEditId(post.id);
    setTitle(post.title);
    setBody(post.body);
  }

  function handleCancel() {
    setEditId(null);
    setTitle("");
    setBody("");
  }

  return (
    <div className="app">
      <h1>Posts</h1>

      <form className="form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          placeholder="Body"
          value={body}
          onChange={(e) => setBody(e.target.value)}
        />
        <div className="form-actions">
          <button type="submit">
            {editId ? "Update" : "Add Post"}
          </button>
          {editId && (
            <button type="button" onClick={handleCancel}>
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="list">
        {data.map((post) => (
          <div className="card" key={post.id}>
            <h2>{post.title}</h2>
            <p>{post.body}</p>
            <div className="card-actions">
              <button onClick={() => handleEdit(post)}>Edit</button>
              <button onClick={() => deleteMutation.mutate(post.id)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
