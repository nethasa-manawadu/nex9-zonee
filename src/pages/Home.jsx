import { useState, useEffect } from "react";
import { 
  addDoc, 
  collection, 
  serverTimestamp, 
  query, 
  orderBy, 
  limit, 
  onSnapshot,
  doc,
  deleteDoc  // Make sure this is imported
} from "firebase/firestore";
import { db } from "../config/firebase";
import { motion } from "framer-motion";
import { signOut } from "firebase/auth";
import { auth } from "../config/firebase";

export default function Home({ onViewMessage, currentUser }) {
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [recentMessages, setRecentMessages] = useState([]);

  useEffect(() => {
    const q = query(
      collection(db, "messages"),
      orderBy("createdAt", "desc"),
      limit(10)
    );
    
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const messages = [];
      querySnapshot.forEach((doc) => {
        messages.push({ 
          id: doc.id, 
          ...doc.data(),
          isOwner: doc.data().userId === currentUser?.uid
        });
      });
      setRecentMessages(messages);
    });
    
    return () => unsubscribe();
  }, [currentUser]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!message.trim()) return;
    
    setIsSubmitting(true);
    
    try {
      await addDoc(collection(db, "messages"), {
        text: message,
        createdAt: serverTimestamp(),
        replies: [],
        userId: currentUser.uid,
        userEmail: currentUser.email
      });
      
      setMessage("");
    } catch (error) {
      console.error("Error sending message: ", error);
    } finally {
      setIsSubmitting(false);
    }
  };

const handleDeleteMessage = async (messageId) => {
  if (window.confirm("Are you sure you want to delete this message?")) {
    try {
      await deleteDoc(doc(db, "messages", messageId));
    } catch (error) {
      console.error("Error deleting message: ", error);
    }
  }
};

  const handleSignOut = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Error signing out: ", error);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <h1 className="text-5xl font-bold mb-4 text-royal-gold font-royal tracking-wider">NEX9 ZONE</h1>
        <p className="text-lg text-royal-light opacity-80 italic">
          "Whisper your truths across the cosmos, my Queen/King—before the stars kneel at your throne."
        </p>
        
        <div className="mt-4 flex justify-center items-center space-x-4">
          <span className="text-royal-light font-mini">Logged in as: {currentUser.email}</span>
          <button 
            onClick={handleSignOut}
            className="px-4 py-1 text-sm font-mini bg-royal-dark border border-royal-gold text-royal-gold rounded hover:bg-royal-gold hover:text-royal-dark transition"
          >
            Sign Out
          </button>
        </div>
      </motion.div>
      
      <motion.form 
        onSubmit={handleSubmit}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="mb-12"
      >
        <div className="relative">
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Your truth, laid bare before celestial judgment..."
            className="w-full bg-royal-darker border border-royal-gold rounded-lg p-4 focus:outline-none focus:ring-1 focus:ring-royal-gold resize-none h-40 text-royal-light placeholder-royal-light placeholder-opacity-50"
            disabled={isSubmitting}
          />
          
          <button
            type="submit"
            disabled={isSubmitting || !message.trim()}
            className="mt-4 px-6 py-3 bg-royal-gold hover:bg-royal-gold-dark text-royal-dark font-medium rounded-lg transition-colors duration-300 hover:shadow-lg hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
          >
            {isSubmitting ? (
              <>
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Proclaiming across stars...</span>
              </>
            ) : (
              <span>Speak—let the void listen</span>
            )}
          </button>
        </div>
      </motion.form>
      
      <div className="mt-12">
        <h2 className="text-2xl font-semibold mb-6 text-royal-gold border-b border-royal-gold pb-2">Galactic proclamations</h2>
        <div className="space-y-6">
          {recentMessages.map((msg) => (
            <motion.div
              key={msg.id}
              whileHover={{ scale: 1.01 }}
              className="p-6 bg-royal-darker rounded-lg border border-royal-gold border-opacity-30 transition-all relative"
            >
              <div onClick={() => onViewMessage(msg)} className="cursor-pointer">
                <p className="whitespace-pre-line text-royal-light">{msg.text}</p>
                <div className="flex justify-between items-center mt-4">
                  <p className="text-sm text-royal-light font-mini opacity-60">
                    unknown being • {new Date(msg.createdAt?.toDate()).toLocaleString()}
                  </p>
                </div>
              </div>
              
              {msg.isOwner && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDeleteMessage(msg.id);
                  }}
                  className="absolute top-2 right-2 text-royal-light hover:text-royal-gold transition"
                  title="Delete proclamation"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                </button>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}