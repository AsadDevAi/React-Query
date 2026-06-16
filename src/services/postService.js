import axios from "axios";

const API = "https://jsonplaceholder.typicode.com/posts";

export async function getPosts() {
  const response = await axios.get(API);
  return response.data;
}

export async function createPost(post) {
  const response = await axios.post(API, post);
  return response.data;
}

export async function updatePost(post) {
  const response = await axios.put(`${API}/${post.id}`, post);
  return response.data;
}

export async function deletePost(id) {
  const response = await axios.delete(`${API}/${id}`);
  return response.data;
}
