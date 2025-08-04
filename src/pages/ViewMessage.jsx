import { useState } from "react";
import { 
  doc, 
  updateDoc, 
  arrayUnion,
  arrayRemove,
  deleteDoc
} from "firebase/firestore";
import { db } from "../config/firebase";
import { motion } from "framer-motion";

export default function ViewMessage({ message, onBack, currentUser }) {
  const [reply, setReply] = useState("");
  const [isReplying, setIsReplying] = useState(false);

  const handleReply = async () => {
    if (!reply.trim()) return;
    
    setIsReplying(true);
    
    try {
      const replyData = {
        text: reply,
        userId: currentUser.uid,
        userEmail: currentUser.email,
        createdAt: new Date() // Using client-side timestamp
      };

      await updateDoc(doc(db, "messages", message.id), {
        replies: arrayUnion(replyData)
      });
      
      setReply("");
    } catch (error) {
      console.error("Error sending reply: ", error);
    } finally {
      setIsReplying(false);
    }
  };

  const handleDeleteReply = async (replyToDelete) => {
    if (window.confirm("Are you sure you want to delete this reply?")) {
      try {
        await updateDoc(doc(db, "messages", message.id), {
          replies: arrayRemove(replyToDelete)
        });
      } catch (error) {
        console.error("Error deleting reply: ", error);
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-2xl mx-auto"
    >
      <button
        onClick={onBack}
        className="mb-6 flex items-center text-royal-gold hover:text-royal-gold-light transition-colors"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
        </svg>
        Back to the throne chamber
      </button>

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
      </motion.div>
      
    {/*add a topic alike paragraph here*/}
      
      <div className="bg-royal-darker rounded-lg p-6 mb-8 border border-royal-gold border-opacity-30">
        <p className="whitespace-pre-line text-royal-light text-lg">{message.text}</p>
        <div className="flex justify-between items-center mt-4">
          <p className="text-sm font-mini text-royal-light opacity-60">
            unknown being • {new Date(message.createdAt?.toDate()).toLocaleString()}
          </p>
          {message.userId === currentUser?.uid && (
            <button
              onClick={() => {
                if (window.confirm("Delete this proclamation and all replies?")) {
                  onBack();
                  deleteDoc(doc(db, "messages", message.id));
                }
              }}
              className="text-royal-light hover:text-royal-gold text-sm flex items-center"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            </button>
          )}
        </div>
      </div>
      
      <div className="mb-8">
        <h3 className="text-4xl font-semibold mb-6 text-royal-gold border-b border-royal-gold pb-2">THE SOVEREIGN SPEAKS BACK</h3>
        {message.replies?.length > 0 ? (
          <div className="space-y-4">
            {message.replies.map((r, i) => (
              <div key={i} className="bg-royal-dark rounded-lg p-4 border border-royal-gold border-opacity-20 relative">
                <p className="text-royal-light">{r.text}</p>
                <div className="flex justify-between items-center mt-2">
                  <p className="text-sm font-mini text-royal-light opacity-60">
                    unknown being • {r.createdAt ? new Date(r.createdAt.toDate()).toLocaleString() : 'Just now'}
                  </p>
                  {r.userId === currentUser?.uid && (
                    <button
                      onClick={() => handleDeleteReply(r)}
                      className="text-royal-light hover:text-royal-gold text-xs flex items-center"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      Delete
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="opacity-70 text-royal-light italic">No replies yet. Be the first to respond.</p>
        )}
      </div>
      
      <div>
        <h3 className="text-xl font-semibold mb-4 text-royal-gold">Add Your Reply</h3>
        <textarea
          value={reply}
          onChange={(e) => setReply(e.target.value)}
          placeholder="Your response to the proclamation..."
          className="w-full bg-royal-darker border border-royal-gold rounded-lg p-4 focus:outline-none focus:ring-1 focus:ring-royal-gold resize-none h-32 mb-4 text-royal-light placeholder-royal-light placeholder-opacity-50"
          disabled={isReplying}
        />
        <button
          onClick={handleReply}
          disabled={isReplying || !reply.trim()}
          className="px-6 py-2 bg-royal-gold hover:bg-royal-gold-dark text-royal-dark rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isReplying ? (
            <>
              <svg className="animate-spin -ml-1 mr-2 h-4 w-4 inline" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Responding...
            </>
          ) : "Submit Reply"}
        </button>
      </div>
    </motion.div>
  );
}