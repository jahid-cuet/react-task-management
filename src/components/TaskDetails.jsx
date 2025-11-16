import { useEffect, useState } from "react";
import { useParams,useNavigate} from "react-router-dom";
import { db } from "../firebase";
import { doc, getDoc, collection, addDoc, onSnapshot, orderBy, query } from "firebase/firestore";
import { useAuth } from "../contexts/AuthContext";


export default function TaskView() {
  const { id } = useParams(); // taskID
  const { currentUser } = useAuth();

  const [task, setTask] = useState(null);
  const [comments, setComments] = useState([]);
  const [commentInput, setCommentInput] = useState("");
  const navigate = useNavigate();

  // Fetch task details
  useEffect(() => {
    const fetchTask = async () => {
      const docSnap = await getDoc(doc(db, "tasks", id));
      if (docSnap.exists()) setTask(docSnap.data());
    };
    fetchTask();
  }, [id]);

  // Fetch comments
  useEffect(() => {
    const q = query(
      collection(db, "tasks", id, "comments"),
      orderBy("timestamp", "asc")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      setComments(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    });

    return () => unsubscribe();
  }, [id]);

  // Add new comment
  async function handleCommentSubmit(e) {
    e.preventDefault();
    if (!commentInput.trim()) return;

    await addDoc(collection(db, "tasks", id, "comments"), {
      text: commentInput,
      authorId: currentUser.uid,
      authorName: currentUser.displayName || "Unknown",
      timestamp: Date.now(),
    });

    setCommentInput("");
  }

  if (!task) return <p>Loading...</p>;

  return (


    <div style={{ maxWidth: "800px", margin: "40px auto" }}>
      {/* Task Details */}
      <h2>{task.title}</h2>
      <p>{task.description}</p>
      <p>{task.priority}</p>
      <hr />

      {/* Comments Section */}
      <h3>Comments</h3>

{comments.length === 0 ? (
  <p style={{ color: "gray" }}>No comments yet.</p>
) : (
  comments.map((c) => (
   <div
  key={c.id}
  style={{
    background: "#f8f8f8",
    padding: "12px",
    borderRadius: "8px",
    marginBottom: "10px"
  }}
>
    <strong>{JSON.parse(c.authorName).username}</strong>
  <p style={{ margin: 0 }}>{c.text}</p>
</div>

  ))
)}


      {/* Comment Form */}
      <form onSubmit={handleCommentSubmit} style={{ marginTop: "20px" }}>
        <textarea
          value={commentInput}
          onChange={(e) => setCommentInput(e.target.value)}
          placeholder="Write your comment..."
          style={{
            width: "100%",
            height: "90px",
            borderRadius: "8px",
            padding: "10px",
            border: "1px solid #ddd"
          }}
        ></textarea>

        <button
          type="submit"
          style={{
            background: "#3f51b5",
            color: "white",
            padding: "10px 20px",
            border: "none",
            marginTop: "10px",
            borderRadius: "6px",
            cursor: "pointer"
          }}
        >
          Publish Comment
        </button>
      </form>

      <button
  className="btn btn-secondary mt-3 px-4 py-2 rounded-3 shadow-sm"
  onClick={() => navigate("/admin-dashboard")}
>
  Back
</button>

    </div>
    
  );
}
