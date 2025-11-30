import { useContext } from "react";
import Post from "./Post.jsx";
import { PostList as PostListData } from "../store/post-list-store.jsx";

const PostList = ({onGetPostsClick}) => {
  const { postList , addInitialPosts} = useContext(PostListData);

  return (
    <div className="container mt-3">
      {postList && postList.length > 0 ? (
        postList.map((post) => <Post key={post.id} post={post} />)
      ) : (
        <>
          <h1 className="NoPost">No posts available</h1>
          <button className="btn btn-primary GetPost" type="button" onClick={onGetPostsClick}> Get Post From Server</button>
        </>
      )}
    </div>
  );
};

export default PostList;
