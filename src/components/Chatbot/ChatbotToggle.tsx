import { useState, useEffect } from "react";
import ChatWindow from "./ChatWindow";
import mascotImg from "../../assets/Dynamics_Mascot.png";

export default function ChatbotToggle() {
  const [mounted] = useState(true); // Always mounted to show greeting on page load
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const [showGreeting, setShowGreeting] = useState(false);
  // match animation duration in CSS (ms)
  const ANIM_MS = 320;

  // Show greeting popup immediately on first load, then every 6 seconds when chat is not open
  useEffect(() => {
    if (!open) {
      // Show greeting immediately
      setShowGreeting(true);
      const hideTimeout = setTimeout(() => {
        setShowGreeting(false);
      }, 2500);

      // Then show greeting every 6 seconds
      const greetingTimer = setInterval(() => {
        setShowGreeting(true);
        setTimeout(() => {
          setShowGreeting(false);
        }, 2500);
      }, 6000);

      return () => {
        clearTimeout(hideTimeout);
        clearInterval(greetingTimer);
      };
    }
  }, [open]);

  const requestMinimize = () => {
    // play closing animation, then hide (minimize) but keep mounted
    setClosing(true);
    setTimeout(() => {
      setOpen(false); // becomes minimized
      setClosing(false);
    }, ANIM_MS);
  };

  return (
    <>
      {/* Floating Button with Bob Animation */}
      <button
        onClick={() => {
          if (open) {
            requestMinimize();
          } else {
            setOpen(true);
          }
        }}
        className="fixed bottom-6 right-6 z-50 bg-transparent border-none p-0 transition-all hover:scale-110 cursor-pointer animate-chatbot-bob"
      >
        <img
          src={mascotImg}
          alt="Chatbot"
          className="w-16 h-16 object-contain drop-shadow-lg"
        />

        {/* Greeting Popup */}
        {showGreeting && (
          <div className="absolute bottom-20 left-1/2 animate-greeting-pop pointer-events-none">
            <div className="bg-transparent border-2 border-[#D12229] text-[#D12229] px-4 py-2 rounded-2xl text-sm font-medium whitespace-nowrap shadow-lg">
               Hi there!
            </div>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1 w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-[#D12229]"></div>
          </div>
        )}
      </button>

      {/* Chat Window (appears from the toggle) */}
      {mounted && (
        <div className="fixed bottom-24 right-6 z-50">
          <ChatWindow onRequestClose={requestMinimize} closing={closing} isVisible={open} />
        </div>
      )}
    </>
  );
}
