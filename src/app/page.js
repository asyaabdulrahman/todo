"use client"
import { useEffect,useState } from "react";
import { db, auth } from "@/app/lib/firebase"; // Ensure these are exported from your config
import { 
  collection, addDoc, query, where, onSnapshot, 
  deleteDoc, doc, updateDoc, serverTimestamp 
} from "firebase/firestore";
import { onAuthStateChanged, signOut } from "firebase/auth";
import Login from "./login/page";
import Register from "./signup/page";

export default function Home() { 
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState('');
  const [user, setUser] = useState(null);
    const [loading,setLoading] = useState(true);
  const [isLoginView, setIsLoginView] = useState(true); // New state to toggle views

// --- ADDED THIS FUNCTION BACK ---
  const handleLogin = (userData) => { 
    setUser(userData);
    // Note: onAuthStateChanged handles persistence, 
    // so you don't strictly need localStorage anymore.
  };
  const handleInputChange = (e) => {
    setInput(e.target.value);
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);
  // 2. FETCH & FILTER: Real-time listener for user-specific tasks
  useEffect(() => {
    if (!user) {
      setTasks([]);
      return;
    }
    // Query: Only get tasks where "userId" matches the logged-in user's UID
    const q = query(
      collection(db, "tasks"), 
      where("userId", "==", user.uid)
    );

     const unsubscribe = onSnapshot(q, (snapshot) => {
      const taskList = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setTasks(taskList);
    });

    return () => unsubscribe();
  }, [user]);
// 3. STORE: Add new task to Firestore
  const addTask = async () => {
    if (input.trim() !== '' && user) {
      try {
        await addDoc(collection(db, "tasks"), {
          text: input,
          userId: user.uid, // Tie task to user
          completed: false,
          createdAt: serverTimestamp()
        });
        setInput('');
      } catch (error) {
        console.error("Error adding task:", error);
      }
    }
  };
   const handleLogout = async () => {
    await signOut(auth);
  };

  const toggleComplete = async (id, currentStatus) => {
    const taskRef = doc(db, "tasks", id);
    await updateDoc(taskRef, { completed: !currentStatus });
  };

  const deleteTask = async (id) => {
    await deleteDoc(doc(db, "tasks", id));
  };
  
  if (!user) {
    return isLoginView ? (
      <Login 
        onLogin={handleLogin} 
        togglePage={() => setIsLoginView(false)} // Switch to Register
      />
    ) : (
      <Register 
        togglePage={() => setIsLoginView(true)} // Switch back to Login
      />
    );
  }
  
  return (
    <div className="container">
      <div className="todolist">
        <div className="header-row">
          <button onClick={handleLogout} className="logout-btn">Logout</button>
        </div>
        <h1>TO-DO LIST</h1>
        <div className="row">
        <input 
          type="text" 
          placeholder="Add a task" 
          value={input} 
          onChange={handleInputChange}
        />
        <button onClick={addTask}>ADD</button> 
        </div>
        <ul id="list-container">
          {tasks.map((task) => (
            <li key={task.id} className={task.completed ? "completed" : ""}>
              {/* Access task.text instead of the whole object */}
              <span onClick={() => toggleComplete(task.id)}>
                {task.text}
              </span>
              <button onClick={() => deleteTask(task.id)}>X</button>
            </li>
          ))}
        </ul>
         
      </div>
    </div>
  );
}
