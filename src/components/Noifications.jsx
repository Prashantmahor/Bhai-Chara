import React, { useState, useEffect } from "react";

const Noifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [filter, setFilter] = useState("All");

  // Sample notification data
  useEffect(() => {
    const sampleNotifications = [
      {
        id: 1,
        type: "like",
        user: {
          name: "Alice Johnson",
          avatar: "https://i.pravatar.cc/150?img=1",
        },
        action: "liked your post",
        postPreview: "Beautiful sunset view from the mountains...",
        timestamp: "2 hours ago",
        read: false,
        postImage:
          "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400",
      },
      {
        id: 2,
        type: "comment",
        user: { name: "Bob Smith", avatar: "https://i.pravatar.cc/150?img=2" },
        action: "commented on your post",
        comment: "Amazing shot! Where was this taken?",
        postPreview: "City skyline at night...",
        timestamp: "4 hours ago",
        read: false,
        postImage:
          "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400",
      },
      {
        id: 3,
        type: "follow",
        user: {
          name: "Charlie Brown",
          avatar: "https://i.pravatar.cc/150?img=3",
        },
        action: "started following you",
        timestamp: "1 day ago",
        read: true,
      },
      {
        id: 4,
        type: "share",
        user: {
          name: "Diana Prince",
          avatar: "https://i.pravatar.cc/150?img=4",
        },
        action: "shared your post",
        postPreview: "Delicious homemade pizza recipe...",
        timestamp: "2 days ago",
        read: true,
        postImage:
          "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400",
      },
      {
        id: 5,
        type: "like",
        user: { name: "Eve Wilson", avatar: "https://i.pravatar.cc/150?img=5" },
        action: "liked your comment",
        postPreview: "Thanks for the tip!",
        timestamp: "3 days ago",
        read: true,
      },
    ];
    setNotifications(sampleNotifications);
  }, []);

  const filteredNotifications =
    filter === "All"
      ? notifications
      : notifications.filter((n) => n.type === filter.toLowerCase());

  const markAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAsUnread = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: false } : n))
    );
  };

  const clearAll = () => {
    setNotifications([]);
  };

  const getIcon = (type) => {
    switch (type) {
      case "like":
        return "❤️";
      case "comment":
        return "💬";
      case "follow":
        return "👤";
      case "share":
        return "🔗";
      default:
        return "🔔";
    }
  };

  return (
    <div className="notifications-container">
      <div className="notifications-header">
        <h1 className="notifications-title">Notifications</h1>
        <div className="notifications-actions">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="filter-select"
          >
            <option value="All">All</option>
            <option value="Likes">Likes</option>
            <option value="Comments">Comments</option>
            <option value="Follows">Follows</option>
            <option value="Shares">Shares</option>
          </select>
          <button onClick={clearAll} className="clear-all-btn">
            Clear All
          </button>
        </div>
      </div>

      <div className="notifications-list">
        {filteredNotifications.length === 0 ? (
          <div className="no-notifications">
            <div className="no-notifications-icon">🔔</div>
            <p>No notifications yet</p>
            <small>You're all caught up!</small>
          </div>
        ) : (
          filteredNotifications.map((notification) => (
            <div
              key={notification.id}
              className={`notification-item ${
                !notification.read ? "unread" : ""
              }`}
            >
              <div className="notification-avatar">
                <img
                  src={notification.user.avatar}
                  alt={notification.user.name}
                />
                <div className="notification-type-icon">
                  {getIcon(notification.type)}
                </div>
              </div>
              <div className="notification-content">
                <div className="notification-text">
                  <span className="user-name">{notification.user.name}</span>{" "}
                  {notification.action}
                  {notification.comment && (
                    <span className="comment-text">
                      : "{notification.comment}"
                    </span>
                  )}
                </div>
                {notification.postPreview && (
                  <div className="post-preview">
                    {notification.postImage && (
                      <img
                        src={notification.postImage}
                        alt="Post preview"
                        className="post-preview-image"
                      />
                    )}
                    <span className="post-preview-text">
                      {notification.postPreview}
                    </span>
                  </div>
                )}
                <div className="notification-timestamp">
                  {notification.timestamp}
                </div>
              </div>
              <div className="notification-actions">
                {!notification.read ? (
                  <button
                    onClick={() => markAsRead(notification.id)}
                    className="mark-read-btn"
                  >
                    Mark as read
                  </button>
                ) : (
                  <button
                    onClick={() => markAsUnread(notification.id)}
                    className="mark-unread-btn"
                  >
                    Mark as unread
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      <style>{`
        .notifications-container {
          max-width: 800px;
          margin: 0 auto;
          padding: 20px;
        }

        .notifications-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 30px;
          padding-bottom: 15px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }

        .notifications-title {
          font-size: 2rem;
          font-weight: 700;
          color: #fff;
          margin: 0;
        }

        .notifications-actions {
          display: flex;
          gap: 15px;
          align-items: center;
        }

        .filter-select {
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 8px;
          color: #fff;
          padding: 8px 12px;
          font-size: 0.9rem;
          backdrop-filter: blur(10px);
        }

        .filter-select:focus {
          outline: none;
          border-color: #ffc107;
          box-shadow: 0 0 0 2px rgba(255, 193, 7, 0.3);
        }

        .clear-all-btn {
          background: rgba(220, 53, 69, 0.8);
          border: none;
          border-radius: 8px;
          color: #fff;
          padding: 8px 16px;
          font-size: 0.9rem;
          cursor: pointer;
          transition: all 0.3s ease;
          backdrop-filter: blur(10px);
        }

        .clear-all-btn:hover {
          background: rgba(220, 53, 69, 1);
          transform: translateY(-1px);
        }

        .notifications-list {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .notification-item {
          display: flex;
          align-items: flex-start;
          gap: 15px;
          padding: 20px;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 12px;
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          transition: all 0.3s ease;
          position: relative;
        }

        .notification-item:hover {
          background: rgba(255, 255, 255, 0.08);
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
        }

        .notification-item.unread {
          background: rgba(255, 193, 7, 0.1);
          border-left: 4px solid #ffc107;
        }

        .notification-item.unread::before {
          content: '';
          position: absolute;
          top: 20px;
          left: 15px;
          width: 8px;
          height: 8px;
          background: #ffc107;
          border-radius: 50%;
        }

        .notification-avatar {
          position: relative;
          flex-shrink: 0;
        }

        .notification-avatar img {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          object-fit: cover;
          border: 2px solid rgba(255, 255, 255, 0.2);
        }

        .notification-type-icon {
          position: absolute;
          bottom: -5px;
          right: -5px;
          background: rgba(0, 0, 0, 0.7);
          border-radius: 50%;
          width: 24px;
          height: 24px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
          border: 2px solid rgba(255, 255, 255, 0.2);
        }

        .notification-content {
          flex: 1;
          min-width: 0;
        }

        .notification-text {
          color: #fff;
          font-size: 0.95rem;
          line-height: 1.4;
          margin-bottom: 8px;
        }

        .user-name {
          font-weight: 600;
          color: #ffc107;
        }

        .comment-text {
          font-style: italic;
          color: rgba(255, 255, 255, 0.8);
        }

        .post-preview {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 8px;
          padding: 10px;
          background: rgba(0, 0, 0, 0.2);
          border-radius: 8px;
        }

        .post-preview-image {
          width: 40px;
          height: 40px;
          border-radius: 6px;
          object-fit: cover;
          flex-shrink: 0;
        }

        .post-preview-text {
          color: rgba(255, 255, 255, 0.7);
          font-size: 0.85rem;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .notification-timestamp {
          color: rgba(255, 255, 255, 0.5);
          font-size: 0.8rem;
        }

        .notification-actions {
          flex-shrink: 0;
        }

        .mark-read-btn, .mark-unread-btn {
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 6px;
          color: #fff;
          padding: 6px 12px;
          font-size: 0.8rem;
          cursor: pointer;
          transition: all 0.3s ease;
          backdrop-filter: blur(10px);
        }

        .mark-read-btn:hover, .mark-unread-btn:hover {
          background: rgba(255, 255, 255, 0.2);
          border-color: rgba(255, 255, 255, 0.3);
        }

        .no-notifications {
          text-align: center;
          padding: 60px 20px;
          color: rgba(255, 255, 255, 0.6);
        }

        .no-notifications-icon {
          font-size: 4rem;
          margin-bottom: 20px;
          opacity: 0.5;
        }

        .no-notifications p {
          font-size: 1.2rem;
          margin: 0 0 10px 0;
        }

        .no-notifications small {
          color: rgba(255, 255, 255, 0.4);
        }

        @media (max-width: 768px) {
          .notifications-header {
            flex-direction: column;
            gap: 15px;
            align-items: flex-start;
          }

          .notifications-actions {
            width: 100%;
            justify-content: space-between;
          }

          .notification-item {
            flex-direction: column;
            gap: 10px;
          }

          .notification-actions {
            align-self: flex-end;
          }
        }
      `}</style>
    </div>
  );
};

export default Noifications;
