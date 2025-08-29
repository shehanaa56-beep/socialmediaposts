// postsReducer.js

const initialState = {
  items: [],
  loading: false,
  error: null,
  comments: {},          // { postId: [comments] }
  commentsLoading: {},   // { postId: boolean }
};

// Action Types
const FETCH_POSTS_REQUEST = "FETCH_POSTS_REQUEST";
const FETCH_POSTS_SUCCESS = "FETCH_POSTS_SUCCESS";
const FETCH_POSTS_FAILURE = "FETCH_POSTS_FAILURE";

const FETCH_COMMENTS_REQUEST = "FETCH_COMMENTS_REQUEST";
const FETCH_COMMENTS_SUCCESS = "FETCH_COMMENTS_SUCCESS";
const FETCH_COMMENTS_FAILURE = "FETCH_COMMENTS_FAILURE";

// Reducer
export default function postsReducer(state = initialState, action) {
  switch (action.type) {
    case FETCH_POSTS_REQUEST:
      return { ...state, loading: true, error: null };
    case FETCH_POSTS_SUCCESS:
      return { ...state, loading: false, items: action.payload };
    case FETCH_POSTS_FAILURE:
      return { ...state, loading: false, error: action.error };

    case FETCH_COMMENTS_REQUEST:
      return {
        ...state,
        commentsLoading: { ...state.commentsLoading, [action.postId]: true },
      };
    case FETCH_COMMENTS_SUCCESS:
      return {
        ...state,
        comments: { ...state.comments, [action.postId]: action.payload },
        commentsLoading: { ...state.commentsLoading, [action.postId]: false },
      };
    case FETCH_COMMENTS_FAILURE:
      return {
        ...state,
        commentsLoading: { ...state.commentsLoading, [action.postId]: false },
      };

    default:
      return state;
  }
}

// =============== ACTION CREATORS WITH THUNKS =================

// Fetch posts (DummyJSON API)
export const fetchPosts = () => async (dispatch) => {
  dispatch({ type: FETCH_POSTS_REQUEST });
  try {
    const res = await fetch("https://dummyjson.com/posts");
    const data = await res.json();
    dispatch({ type: FETCH_POSTS_SUCCESS, payload: data.posts }); // ✅ posts array
  } catch (err) {
    dispatch({ type: FETCH_POSTS_FAILURE, error: err.message });
  }
};

// Fetch comments (DummyJSON API)
export const fetchComments = (postId) => async (dispatch) => {
  dispatch({ type: FETCH_COMMENTS_REQUEST, postId });
  try {
    const res = await fetch(`https://dummyjson.com/comments/post/${postId}`);
    const data = await res.json();
    dispatch({ type: FETCH_COMMENTS_SUCCESS, postId, payload: data.comments }); // ✅ comments array
  } catch (err) {
    dispatch({ type: FETCH_COMMENTS_FAILURE, postId, error: err.message });
  }
};
