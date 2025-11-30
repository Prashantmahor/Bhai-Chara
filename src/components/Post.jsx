import { MdDelete } from "react-icons/md";
import {
  AiOutlineHeart,
  AiFillHeart,
  AiOutlineComment,
  AiOutlineShareAlt,
} from "react-icons/ai";
import { useContext, useState } from "react";
import { PostList } from "../store/post-list-store.jsx";

const Post = ({ post }) => {
  const { deletePost, updatePost } = useContext(PostList);
  const [liked, setLiked] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [newComment, setNewComment] = useState("");

  if (!post) return null; // safeguard

  return (
    <div className="card post-card mb-3 shadow">
      <div className="card-body position-relative">
        <h5 className="card-title">{post.title}</h5>

        {/* Delete Button */}
        <span
          className="position-absolute top-0 end-0 badge rounded-pill bg-danger"
          onClick={() => deletePost(post.id)}
          style={{ cursor: "pointer" }}
        >
          <MdDelete size={20} />
        </span>

        <p className="card-text">{post.body}</p>

        {/* Media */}
        {post.images && post.images.length > 0 && (
          <div className="media mt-3">
            {post.images.map((src, index) => (
              <img
                key={index}
                src={src}
                alt="Post media"
                className="img-fluid mb-2"
                style={{ maxHeight: "300px" }}
              />
            ))}
          </div>
        )}

        {/* ✅ Fixed reactions */}
        <p className="card-text">
          👍 Likes: {post.reactions?.likes ?? 0} | 👎 Dislikes:{" "}
          {post.reactions?.dislikes ?? 0}
        </p>

        {/* Tags */}
        <p className="card-text">Tags: {post.tags?.join(", ") || "No tags"}</p>

        <p className="card-text">User ID: {post.userId || "N/A"}</p>

        {post.tags && post.tags.length > 0 ? (
          post.tags.map((tag) => (
            <span key={tag} className="badge text-bg-primary me-1 hashtag">
              {tag}
            </span>
          ))
        ) : (
          <span className="badge text-bg-secondary">No tags</span>
        )}

        <div className="alert alert-success reactions mt-2" role="alert">
          This post has {post.reactions?.likes ?? 0} likes and{" "}
          {post.reactions?.dislikes ?? 0} dislikes.
        </div>

        {/* Actions */}
        <div className="d-flex gap-3 mt-3">
          <button
            className="btn btn-outline-danger"
            onClick={() => {
              const currentLikes = post.reactions?.likes ?? 0;
              const newLikes = liked ? currentLikes - 1 : currentLikes + 1;
              updatePost(post.id, {
                reactions: { ...post.reactions, likes: newLikes },
              });
              setLiked(!liked);
            }}
          >
            {liked ? <AiFillHeart /> : <AiOutlineHeart />} Like (
            {post.reactions?.likes ?? 0})
          </button>
          <button
            className="btn btn-outline-primary"
            onClick={() => setShowComments(!showComments)}
          >
            <AiOutlineComment /> Comments ({post.comments?.length ?? 0})
          </button>
          <button
            className="btn btn-outline-secondary"
            onClick={() =>
              updatePost(post.id, { shares: (post.shares ?? 0) + 1 })
            }
          >
            <AiOutlineShareAlt /> Share ({post.shares ?? 0})
          </button>
        </div>

        {/* Comments */}
        {showComments && (
          <div className="comments mt-3">
            {(post.comments ?? []).map((comment, index) => (
              <div key={index} className="comment mb-2">
                <strong>{comment.user}:</strong> {comment.text}
              </div>
            ))}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (newComment.trim()) {
                  const updatedComments = [
                    ...(post.comments ?? []),
                    { user: "You", text: newComment },
                  ];
                  updatePost(post.id, { comments: updatedComments });
                  setNewComment("");
                }
              }}
            >
              <input
                type="text"
                className="form-control"
                placeholder="Add a comment..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
              />
              <button type="submit" className="btn btn-primary mt-2">
                Post Comment
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default Post;
