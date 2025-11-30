# TODO List for Adding Features to Home Tab and Create Tab

## Completed Tasks

- [x] Update the post store (post-list-store.jsx) to include new fields: images, comments, likes, shares, and updatePost function.
- [x] Enhance Create.jsx to add file input for uploading images/videos, handle file selection, and include mediaFiles in newPost.
- [x] Modify Post.jsx to display uploaded images/videos, add interactive like/comment/share buttons, and show comments section with ability to add new comments.
      git remote add origin https://github.com/Prashantmahor/Bhai-Chara.git

## Remaining Tasks

- [x] Fix undefined property errors in Post.jsx (added optional chaining for comments, shares, reactions).
- [ ] Test the application to ensure all features work correctly (likes, comments, shares, image/video display).
- [ ] Handle video files in addition to images (currently only images are displayed).
- [ ] Improve UI/UX for media display (e.g., carousel for multiple images).
- [ ] Add notifications for likes, comments, shares (integrate with Noifications.jsx).
- [ ] Optimize file upload (e.g., file size limits, compression).

## Notes

- React-icons package was already installed, so no additional installations needed.
- Posts now support images (displayed as img tags), likes (increment/decrement), comments (add and display), and shares (increment).
- Create tab allows multiple file uploads for images/videos, stored as data URLs.
