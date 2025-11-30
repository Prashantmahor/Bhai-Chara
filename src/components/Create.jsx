import { useContext, useRef, useState } from "react";
import { PostList } from "../store/post-list-store";
const Create = () => {
  const { addPost } = useContext(PostList);
  const userIdElement = useRef();
  const titleElement = useRef();
  const contentElement = useRef();
  const hashtagsElement = useRef();
  const reactionsElement = useRef();
  const [mediaFiles, setMediaFiles] = useState([]);

  const handleFileChange = (event) => {
    const files = Array.from(event.target.files);
    const promises = files.map((file) => {
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target.result);
        reader.readAsDataURL(file);
      });
    });
    Promise.all(promises).then(setMediaFiles);
  };

  // const handleSubmit=(event)=>{
  //   event.preventDefault();
  //     const userId = userIdElement.current.value;
  //     const title = titleElement.current.value;
  //     const content = contentElement.current.value;
  //     const hashtags = hashtagsElement.current.value.split(' ');
  //     const reactions = reactionsElement.current.value.split(' ');

  //   addPost({
  //     userId,
  //     title,
  //     content,
  //     hashtags,
  //     reactions
  // });
  // }

  const handleSubmit = (event) => {
    event.preventDefault();

    const userId = userIdElement.current.value || "user1";
    const title = titleElement.current.value || "Untitled Post";
    const content = contentElement.current.value || "No content";
    const hashtags = hashtagsElement.current.value
      ? hashtagsElement.current.value.split(" ")
      : [];
    const reactions = reactionsElement.current.value
      ? parseInt(reactionsElement.current.value)
      : 0;

    // Post object
    const newPost = {
      id: Date.now().toString(), // unique id
      userId,
      title,
      body: content,
      tags: hashtags,
      reactions,
      images: mediaFiles,
      comments: [],
      shares: 0,
    };

    addPost(newPost);

    // Clear form
    userIdElement.current.value = "";
    titleElement.current.value = "";
    contentElement.current.value = "";
    hashtagsElement.current.value = "";
    reactionsElement.current.value = "";
    setMediaFiles([]);
  };

  return (
    <form className="create-post" onSubmit={handleSubmit}>
      <div className="mb-3">
        <label htmlFor="userId" className="form-label">
          User ID
        </label>
        <input
          ref={userIdElement}
          type="text"
          className="form-control"
          id="userId"
          placeholder="Enter your user ID"
        />
      </div>

      <div className="mb-3">
        <label htmlFor="title" className="form-label">
          Post Title
        </label>
        <input
          ref={titleElement}
          type="text"
          className="form-control"
          id="title"
          placeholder="How are you feeling today..."
        />
      </div>

      <div className="mb-3">
        <label htmlFor="content" className="form-label">
          Post Content
        </label>
        <textarea
          ref={contentElement}
          className="form-control"
          id="content"
          rows="3"
          placeholder="What's on your mind?"
        ></textarea>
      </div>

      <div className="mb-3">
        <label htmlFor="hashtags" className="form-label">
          Post Hashtags
        </label>
        <input
          ref={hashtagsElement}
          type="text"
          className="form-control"
          id="hashtags"
          placeholder="#happy #blessed"
        />
      </div>

      <div className="mb-3">
        <label htmlFor="media" className="form-label">
          Upload Images/Videos
        </label>
        <input
          type="file"
          className="form-control"
          id="media"
          multiple
          accept="image/*,video/*"
          onChange={handleFileChange}
        />
      </div>

      <div className="mb-3">
        <label htmlFor="reactions" className="form-label">
          Post Reactions
        </label>
        <textarea
          ref={reactionsElement}
          className="form-control"
          id="reactions"
          rows="3"
          placeholder="What reactions do you want to include?"
        ></textarea>
      </div>
      <button type="submit" className="btn btn-primary">
        Post
      </button>
    </form>
  );
};

export default Create;
