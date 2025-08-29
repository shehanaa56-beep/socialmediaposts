// App.js
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchPosts, fetchComments } from "./postsReducer";
import "./App.css";

function App() {
  const dispatch = useDispatch();
  const { items: posts, loading, error, comments, commentsLoading } =
    useSelector((state) => state.posts);

  const [selectedPost, setSelectedPost] = useState(null);

  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

  const handlePostClick = (postId) => {
    setSelectedPost(postId);
    if (!comments[postId]) {
      dispatch(fetchComments(postId));
    }
  };

  if (loading) {
    return (
      <div className="app">
        <div className="container center">
          <div>
            <div className="spinner" />
            <div className="msg">Loading posts…</div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app">
        <div className="container">
          <div className="msg error">Error: {error}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <div className="container">
        <div className="header">
          <h1>Posts</h1>
          <span className="badge">{posts.length} loaded</span>
        </div>

        <div className="posts">
          {posts.map((post) => {
            const isSelected = selectedPost === post.id;
            return (
              <div
                key={post.id}
                className={`post-card ${isSelected ? "selected" : ""}`}
                onClick={() => handlePostClick(post.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") handlePostClick(post.id);
                }}
                aria-pressed={isSelected}
              >
                <h3 className="post-title">{post.title}</h3>
                <p className="post-body">{post.body}</p>

                {isSelected && (
                  <div className="comments">
                    <h4 style={{ margin: "0 0 8px 0" }}>Comments</h4>

                    {commentsLoading[post.id] ? (
                      <div>
                        <div className="spinner" />
                        <div className="msg">Loading comments…</div>
                      </div>
                    ) : comments[post.id] ? (
                      comments[post.id].map((c) => (
                        <div className="comment" key={c.id}>
                          <div className="comment-email">{c.email}</div>
                          <p className="comment-body">{c.body}</p>
                        </div>
                      ))
                    ) : (
                      <div className="msg">No comments</div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default App;