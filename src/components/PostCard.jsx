
// export default function PostCard({
//   user = { name: "username", avatar: "https://i.pravatar.cc/150?img=1" },
//   location = "",
//   images = [
//     "https://images.unsplash.com/photo-1526045612212-70caf35c14df?q=80&w=1600&auto=format&fit=crop",
//   ],
//   caption = "This is an awesome caption with emojis 😎✨",
//   likes = 123,
//   timeAgo = "1 DAY AGO",
//   comments = [
//     { user: "alice", text: "Love this!" },
//     { user: "bob", text: "Great shot" },
//   ],
// }) {
//   const [liked, setLiked] = useState(false);
//   const [saved, setSaved] = useState(false);
//   const [likeCount, setLikeCount] = useState(likes);
//   const [showAllCaption, setShowAllCaption] = useState(false);
//   const [showAllComments, setShowAllComments] = useState(false);
//   const [index, setIndex] = useState(0);
//   const [burst, setBurst] = useState(false);
//   const imgWrapRef = useRef(null);
//   const startX = useRef(0);
//   const deltaX = useRef(0);

//   // Like handlers
//   const toggleLike = () => {
//     setLiked((prev) => {
//       const next = !prev;
//       setLikeCount((c) => c + (next ? 1 : -1));
//       return next;
//     });
//   };

//   // Double tap like + heart burst
//   const handleImageDoubleTap = () => {
//     if (!liked) toggleLike();
//     setBurst(true);
//     setTimeout(() => setBurst(false), 700);
//   };

//   // Carousel controls
//   const prev = () => setIndex((i) => (i === 0 ? images.length - 1 : i - 1));
//   const next = () => setIndex((i) => (i === images.length - 1 ? 0 : i + 1));

//   // Touch swipe
//   useEffect(() => {
//     const el = imgWrapRef.current;
//     if (!el) return;

//     const onTouchStart = (e) => {
//       startX.current = e.touches[0].clientX;
//     };
//     const onTouchMove = (e) => {
//       deltaX.current = e.touches[0].clientX - startX.current;
//     };
//     const onTouchEnd = () => {
//       if (deltaX.current > 60) prev();
//       else if (deltaX.current < -60) next();
//       deltaX.current = 0;
//     };

//     el.addEventListener("touchstart", onTouchStart);
//     el.addEventListener("touchmove", onTouchMove);
//     el.addEventListener("touchend", onTouchEnd);
//     return () => {
//       el.removeEventListener("touchstart", onTouchStart);
//       el.removeEventListener("touchmove", onTouchMove);
//       el.removeEventListener("touchend", onTouchEnd);
//     };
//   }, [images.length]);

//   const HeartIcon = ({ filled, className = "w-7 h-7" }) => (
//     <svg
//       aria-hidden="true"
//       viewBox="0 0 24 24"
//       className={`${className} ${filled ? "fill-current" : "fill-none"}`}
//       stroke="currentColor"
//       strokeWidth="1.8"
//     >
//       <path
//         strokeLinecap="round"
//         strokeLinejoin="round"
//         d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.94 0-3.61 1.127-4.312 2.739-.702-1.612-2.372-2.739-4.313-2.739C5.099 3.75 3 5.765 3 8.25c0 7.125 9 12 9 12s9-4.875 9-12Z"
//       />
//     </svg>
//   );

//   const CommentIcon = () => (
//     <svg viewBox="0 0 24 24" className="w-7 h-7" stroke="currentColor" fill="none" strokeWidth="1.8">
//       <path strokeLinecap="round" strokeLinejoin="round" d="M7 8h10M7 12h6"/>
//       <path strokeLinecap="round" strokeLinejoin="round" d="M21 12c0 3.866-3.582 7-8 7a9.87 9.87 0 0 1-3.9-.8L3 20l1.8-4.1A7.9 7.9 0 0 1 5 12c0-3.866 3.582-7 8-7s8 3.134 8 7Z"/>
//     </svg>
//   );

//   const SendIcon = () => (
//     <svg viewBox="0 0 24 24" className="w-7 h-7" stroke="currentColor" fill="none" strokeWidth="1.8">
//       <path strokeLinecap="round" strokeLinejoin="round" d="M22 2 11 13"/>
//       <path strokeLinecap="round" strokeLinejoin="round" d="M22 2 15 22l-4-9-9-4 20-7Z"/>
//     </svg>
//   );

//   const SaveIcon = ({ filled }) => (
//     <svg viewBox="0 0 24 24" className="w-7 h-7" stroke="currentColor" fill={filled ? "currentColor" : "none"} strokeWidth="1.8">
//       <path strokeLinecap="round" strokeLinejoin="round" d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1Z"/>
//     </svg>
//   );

//   return (
//     <article className="max-w-[480px] w-full bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
//       {/* Header */}
//       <header className="flex items-center justify-between px-4 py-3">
//         <div className="flex items-center gap-3">
//           <img src={user.avatar} alt={`${user.name} avatar`} className="w-10 h-10 rounded-full object-cover" />
//           <div className="leading-tight">
//             <div className="font-semibold text-sm">{user.name}</div>
//             {location ? <div className="text-xs text-gray-500">{location}</div> : null}
//           </div>
//         </div>
//         <button className="text-2xl leading-none px-2" aria-label="More options">⋯</button>
//       </header>

//       {/* Media */}
//       <div
//         ref={imgWrapRef}
//         onDoubleClick={handleImageDoubleTap}
//         className="relative bg-black select-none"
//       >
//         <img
//           key={index}
//           src={images[index]}
//           alt="post media"
//           className="w-full max-h-[560px] object-cover"
//           draggable={false}
//         />

//         {/* Heart burst */}
//         <div
//           className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-200 ${
//             burst ? "opacity-100" : "opacity-0"
//           }`}
//         >
//           <HeartIcon filled className="w-24 h-24 text-white drop-shadow-[0_6px_12px_rgba(0,0,0,0.35)]" />
//         </div>

//         {/* Carousel controls & dots */}
//         {images.length > 1 && (
//           <>
//             <button
//               onClick={prev}
//               className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full w-8 h-8 grid place-items-center shadow"
//               aria-label="Previous"
//             >
//               ‹
//             </button>
//             <button
//               onClick={next}
//               className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full w-8 h-8 grid place-items-center shadow"
//               aria-label="Next"
//             >
//               ›
//             </button>
//             <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5">
//               {images.map((_, i) => (
//                 <span
//                   key={i}
//                   className={`h-1.5 w-1.5 rounded-full ${i === index ? "bg-white" : "bg-white/50"}`}
//                 />
//               ))}
//             </div>
//           </>
//         )}
//       </div>

//       {/* Actions */}
//       <div className="px-4 pt-3">
//         <div className="flex items-center justify-between">
//           <div className="flex items-center gap-4">
//             <button
//               onClick={toggleLike}
//               aria-pressed={liked}
//               aria-label={liked ? "Unlike" : "Like"}
//               className={`transition-transform active:scale-90 ${liked ? "text-red-500" : ""}`}
//             >
//               <HeartIcon filled={liked} />
//             </button>
//             <button aria-label="Comment" className="transition-transform active:scale-90">
//               <CommentIcon />
//             </button>
//             <button aria-label="Share" className="transition-transform active:scale-90">
//               <SendIcon />
//             </button>
//           </div>
//           <button
//             onClick={() => setSaved((s) => !s)}
//             aria-pressed={saved}
//             aria-label={saved ? "Unsave" : "Save"}
//             className="transition-transform active:scale-90"
//           >
//             <SaveIcon filled={saved} />
//           </button>
//         </div>

//         {/* Likes */}
//         <div className="mt-2 text-sm font-semibold">{likeCount.toLocaleString()} likes</div>

//         {/* Caption */}
//         <div className="mt-2 text-sm">
//           <span className="font-semibold mr-2">{user.name}</span>
//           <span className={!showAllCaption ? "line-clamp-2" : ""}>{caption}</span>
//           {caption.length > 100 && (
//             <button
//               className="ml-2 text-gray-500 hover:text-gray-700"
//               onClick={() => setShowAllCaption((s) => !s)}
//             >
//               {showAllCaption ? "See less" : "more"}
//             </button>
//           )}
//         </div>

//         {/* Comments preview */}
//         {comments?.length ? (
//           <div className="mt-2 text-sm">
//             {!showAllComments && comments.length > 2 ? (
//               <button
//                 onClick={() => setShowAllComments(true)}
//                 className="text-gray-500 hover:text-gray-700"
//               >
//                 View all {comments.length} comments
//               </button>
//             ) : null}

//             <div className="mt-1 flex flex-col gap-1">
//               {(showAllComments ? comments : comments.slice(0, 2)).map((c, i) => (
//                 <div key={i}>
//                   <span className="font-semibold mr-2">{c.user}</span>
//                   <span>{c.text}</span>
//                 </div>
//               ))}
//             </div>
//           </div>
//         ) : null}

//         {/* Time */}
//         <div className="text-[10px] text-gray-400 uppercase mt-2 tracking-wide">{timeAgo}</div>
//       </div>

//       {/* Add comment */}
//       <form
//         className="flex items-center gap-3 px-4 py-3 border-t border-gray-200"
//         onSubmit={(e) => {
//           e.preventDefault();
//           // no-op demo
//         }}
//       >
//         <input
//           type="text"
//           placeholder="Add a comment..."
//           className="flex-1 outline-none placeholder:text-gray-400 text-sm"
//         />
//         <button type="submit" className="text-sky-500 font-semibold text-sm disabled:text-sky-300" disabled>
//           Post
//         </button>
//       </form>
//     </article>
//   );
// }
