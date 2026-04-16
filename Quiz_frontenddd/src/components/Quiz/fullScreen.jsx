import React, { useRef, useEffect, useState } from "react";

export default function FullScreenQuiz({ children, onSubmit, onClose }) {
  const quizContainerRef = useRef(null);
  const leaveCountRef = useRef(0);
  const leftWindowRef = useRef(false);
  const [isFullScreen, setIsFullScreen] = useState(false);

  // Force full screen on mount
  useEffect(() => {
    setTimeout(() => {
      if (quizContainerRef.current && !document.fullscreenElement) {
        quizContainerRef.current.requestFullscreen();
        setIsFullScreen(true);
      }
    }, 100);
  }, []);

  // Cheating detection logic
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" || (e.altKey && e.key === "Tab")) {
        leftWindowRef.current = true;
      }
    };
    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        leftWindowRef.current = true;
      }
      if (document.visibilityState === "visible" && leftWindowRef.current) {
        leaveCountRef.current++;
        if (leaveCountRef.current === 1) {
          alert("Warning - otherwise your quiz will be auto submitted");
          // Force full screen when returning for the first time
          setTimeout(() => {
            if (quizContainerRef.current && !document.fullscreenElement) {
              quizContainerRef.current.requestFullscreen();
              setIsFullScreen(true);
            }
          }, 100);
        } else if (leaveCountRef.current === 2) {
          alert("Attempt to cheating. Quiz will be auto submitted.");
          setTimeout(() => {
            if (onSubmit) onSubmit();
            if (onClose) onClose();
          }, 0);
        }
        leftWindowRef.current = false;
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [onSubmit, onClose]);

  // Manual full screen toggle (optional)
  const handleFullScreen = () => {
    if (quizContainerRef.current) {
      if (!document.fullscreenElement) {
        quizContainerRef.current.requestFullscreen();
        setIsFullScreen(true);
      } else {
        document.exitFullscreen();
        setIsFullScreen(false);
      }
    }
  };

  // Prevent copy and text selection
  useEffect(() => {
    const preventCopy = (e) => {
      e.preventDefault();
      alert("Copying quiz questions is not allowed.");
    };
    const preventSelect = (e) => {
      e.preventDefault();
    };
    if (quizContainerRef.current) {
      quizContainerRef.current.addEventListener("copy", preventCopy);
      quizContainerRef.current.addEventListener("selectstart", preventSelect);
    }
    return () => {
      if (quizContainerRef.current) {
        quizContainerRef.current.removeEventListener("copy", preventCopy);
        quizContainerRef.current.removeEventListener(
          "selectstart",
          preventSelect
        );
      }
    };
  }, []);

  // Attempt to block screenshots
  useEffect(() => {
    const handlePrintScreen = (e) => {
      if (e.key === "PrintScreen") {
        // Blur the quiz window for a moment
        if (quizContainerRef.current) {
          quizContainerRef.current.style.filter = "blur(10px)";
          setTimeout(() => {
            quizContainerRef.current.style.filter = "none";
          }, 1500);
        }
        // Attempt to clear clipboard
        if (navigator.clipboard) {
          navigator.clipboard.writeText("");
        }
        alert("Screenshot capturing is not allowed.");
      }
    };
    window.addEventListener("keyup", handlePrintScreen);
    return () => {
      window.removeEventListener("keyup", handlePrintScreen);
    };
  }, []);

  return (
    <div
      className="take-quiz-container"
      ref={quizContainerRef}
      style={{
        userSelect: "none",
        WebkitUserSelect: "none",
        MozUserSelect: "none",
      }}
    >
      <button
        type="button"
        className="quiz-fullscreen-btn"
        style={{ marginBottom: "1rem", float: "right" }}
        onClick={handleFullScreen}
      >
        {isFullScreen ? "Exit Full Screen" : "Full Screen"}
      </button>
      {/* No extra text above quiz window */}
      {children}
    </div>
  );
}
