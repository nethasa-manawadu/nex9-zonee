import { useState, useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./config/firebase";
import Home from "./pages/Home";
import ViewMessage from "./pages/ViewMessage";
import Auth from "./pages/Auth";

export default function App() {
  const [viewingMessage, setViewingMessage] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-black text-gold flex items-center justify-center">
        <div className="text-4xl font-serif animate-pulse">Loading...</div>
      </div>
    );
  }

  return (
    <div 
      className="min-h-screen text-white font-serif"
      style={{
        backgroundImage: "url('src/assets/bg-img.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed"
      }}
    >
      {/* Semi-transparent overlay for better readability */}
      <div className="fixed inset-0 bg-black bg-opacity-50"></div>
      
      <main className="container mx-auto px-4 py-8 relative z-10">
        {!user ? (
          <Auth />
        ) : viewingMessage ? (
          <ViewMessage 
            message={viewingMessage} 
            onBack={() => setViewingMessage(null)}
            currentUser={user}
          />
        ) : (
          <Home 
            onViewMessage={setViewingMessage} 
            currentUser={user}
          />
        )}
      </main>
    </div>
  );
}