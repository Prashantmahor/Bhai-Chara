import { useReducer, createContext } from "react";

// Context
export const PostList = createContext({
  postList: [],
  addPost: () => {},
  deletePost: () => {},
  addInitialPosts: () => {},
  updatePost: () => {},
});

// Reducer
const postListReducer = (currentPostList, action) => {
  let newPostList = currentPostList;

  if (action.type === "DELETE_POST") {
    newPostList = currentPostList.filter(
      (post) => post.id !== action.payload.postId
    );
  } else if (action.type === "ADD_POST") {
    newPostList = [action.payload, ...currentPostList];
  } else if (action.type === "ADD_INITIAL_POSTS") {
    newPostList = [...action.payload, ...currentPostList];
  } else if (action.type === "UPDATE_POST") {
    newPostList = currentPostList.map((post) =>
      post.id === action.payload.postId
        ? { ...post, ...action.payload.updates }
        : post
    );
  }

  return newPostList;
};
// Provider
const PostListProvider = ({ children }) => {
  const [postList, dispatchPostList] = useReducer(
    postListReducer,
    [] // 👈 yahan [] use karo, {} nahi
  );

  const addPost = (post) => {
    const newPost = {
      id: Date.now().toString(),
      title: post.title || "Untitled Post",
      body: post.body || "No content",
      reactions: post.reactions || { likes: 0, dislikes: 0 },
      userId: post.userId || "user1",
      tags: post.tags || [],
      images: post.images || [],
      comments: post.comments || [],
      shares: post.shares || 0,
    };
    dispatchPostList({ type: "ADD_POST", payload: newPost });
  };

  const addInitialPosts = (posts) => {
    posts.forEach((post) => {
      dispatchPostList({ type: "ADD_POST", payload: post });
    });
  };

  const deletePost = (id) => {
    dispatchPostList({ type: "DELETE_POST", payload: { postId: id } });
    console.log(`Post with id ${id} deleted`);
  };

  const updatePost = (postId, updates) => {
    dispatchPostList({ type: "UPDATE_POST", payload: { postId, updates } });
  };

  return (
    <PostList.Provider
      value={{ postList, addInitialPosts, addPost, deletePost, updatePost }}
    >
      {children}
    </PostList.Provider>
  );
};
export default PostListProvider;
