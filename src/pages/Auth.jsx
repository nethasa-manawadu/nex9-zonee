import { useState } from "react";
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword 
} from "firebase/auth";
import { auth } from "../config/firebase";

export default function Auth() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please fill all fields");
      return;
    }

    setLoading(true);
    setError("");

    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
      }
    } catch (err) {
      switch (err.code) {
        case "auth/invalid-email":
          setError("Invalid email format");
          break;
        case "auth/user-not-found":
          setError("No user found with this email");
          break;
        case "auth/wrong-password":
          setError("Incorrect password");
          break;
        case "auth/email-already-in-use":
          setError("Email already in use");
          break;
        case "auth/weak-password":
          setError("Password should be at least 6 characters");
          break;
        default:
          setError("Failed to authenticate. Please try again.");
      }
      console.error("Authentication error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto p-8 bg-royal-darker rounded-lg border border-royal-gold">
      <h2 className="text-3xl text-royal-gold mb-6 text-center">
        {isLogin ? "Royal Sign In" : "Royal Registration"}
      </h2>
      
      {error && (
        <div className="mb-4 p-3 bg-royal-red/20 text-royal-light border border-royal-red rounded">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-royal-light mb-2">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 bg-royal-dark border border-royal-gold rounded text-royal-light"
            placeholder="your@email.com"
            required
          />
        </div>

        <div>
          <label className="block text-royal-light mb-2">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 bg-royal-dark border border-royal-gold rounded text-royal-light"
            placeholder="••••••••"
            minLength="6"
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 bg-royal-gold text-royal-dark font-medium rounded hover:bg-royal-gold-dark transition disabled:opacity-50"
        >
          {loading ? "Processing..." : isLogin ? "Sign In" : "Register"}
        </button>
      </form>

      <div className="mt-4 text-center text-royal-light">
        <button 
          onClick={() => setIsLogin(!isLogin)} 
          className="text-royal-gold hover:underline"
        >
          {isLogin ? "Need an account? Register" : "Have an account? Sign In"}
        </button>
      </div>
    </div>
  );
}