import React, { useState, useEffect, useRef, useContext } from "react";
import { useNavigate, useParams } from "react-router-dom";
import useCourseContent from "../hooks/useCourseContent";
import * as faceapi from 'face-api.js';
import { AuthContext } from "../providers/AuthProvider";
import useAxiosPublic from "../hooks/useAxiosPublic";
import toast, { Toaster } from "react-hot-toast";

const QuizPage = () => {
  const videoRef = useRef();
  const [stream, setStream] = useState(null);
  const { courseId, quizName } = useParams();
  const [selectedQuiz, setSelectedQuiz] = useState(null);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(600);
  const [modalMessage, setModalMessage] = useState("quiz");
  const [modalType, setModalType] = useState("info"); // "info", "success", "cheating"
  const [examStarted, setExamStarted] = useState(false);
  const [examTerminated, setExamTerminated] = useState(false);
  const [faceIssueExamTerminated, setFaceIssueExamTerminated] = useState(false);
  const [isLoading, courseContents] = useCourseContent(courseId);
  const examRef = useRef(null);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);
  const axiosPublic = useAxiosPublic();
  const [totalScore, setTotalScore] = useState(0);
  const navigate = useNavigate();

  const loadModels = async () => {
    const MODEL_URL = '/models';
    await faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL);
    await faceapi.nets.faceRecognitionNet.loadFromUri(MODEL_URL);
    await faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL);
    await faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL);
    await faceapi.nets.ageGenderNet.loadFromUri(MODEL_URL);
  };

  const startVideo = () => {
    navigator.mediaDevices.getUserMedia({ video: true })
      .then((mediaStream) => {
        videoRef.current.srcObject = mediaStream;
        setStream(mediaStream);
      })
      .catch((err) => console.error(err));
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      setStream(null);
    }
  };

  const savePersonDescriptor = (person) => {
    axiosPublic.post('/verifyFace', person)
      .then((result) => {
        if (!result.data.match) {
          toast.error('Face data mismatched');
          setFaceIssueExamTerminated(true);
          stopCamera();
          handleSubmit();
        } else {
          console.log(result);
        }
      })
      .catch((error) => {
        console.log(error);
        toast.error("Failed to check face data from database");
      });
  };

  const detectFaceInRealTime = async () => {
    if (videoRef.current) {
      const detection = await faceapi
        .detectSingleFace(videoRef.current, new faceapi.TinyFaceDetectorOptions())
        .withFaceLandmarks()
        .withFaceDescriptor();

      if (detection) {
        console.log('Detected successfully');
        setLoading(false);
        const { descriptor } = detection;
        const person = {
          email: user.email,
          descriptor: Array.from(descriptor),
        };
        savePersonDescriptor(person);
      } else {
        console.log('No face detected during exam.');
        setFaceIssueExamTerminated(true);
        stopCamera();
        handleSubmit();
      }
    }
  };

  useEffect(() => {
    let interval;
    if (modalMessage === null && examStarted) {
      startVideo();
      loadModels();
      interval = setInterval(() => {
        detectFaceInRealTime();
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [modalMessage, examStarted]);

  useEffect(() => {
    let timer;
    if (examStarted && timeLeft > 0) {
      timer = setTimeout(() => setTimeLeft((prev) => prev - 1), 1000);
    } else if (timeLeft === 0) {
      handleSubmit();
    }
    return () => clearTimeout(timer);
  }, [timeLeft, examStarted]);

  useEffect(() => {
    if (!isLoading && courseContents?.quizes) {
      const quiz = courseContents.quizes.find((q) => q.quizName === quizName);
      setSelectedQuiz(quiz || null);
    }
  }, [courseContents, quizName, isLoading]);

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden" && examStarted) {
        setExamTerminated(true);
        stopCamera();
        handleSubmit();
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, [examStarted]);

  const handleOptionClick = (questionIndex, option) => {
    setAnswers((prev) => ({
      ...prev,
      [questionIndex]: option,
    }));
  };

  const calculateScore = () => {
    const questions = selectedQuiz.quizQuestions;
    let score = 0;
    questions.forEach((question, index) => {
      if (answers[index] === question.correctAnswer) {
        score++;
      }
    });
    return score;
  };

  const handleSubmit = async () => {
    setExamStarted(false);
    const score = calculateScore();
    setTotalScore(score);
    
    // Determine if cheating was detected
    const isCheating = examTerminated || faceIssueExamTerminated;
    
    const submission = {
      courseId,
      quizName,
      answers,
      score,
      isCheating: isCheating,
    };
    
    try {
      const response = await axiosPublic.post(`/addSubmission/${user.email}`, submission);
      
      // Set modal type and message based on cheating status
      if (isCheating) {
        setModalType("cheating");
        let reasonText = "";
        if (examTerminated) {
          reasonText = "Reason: Tab switching or leaving the quiz detected";
        } else if (faceIssueExamTerminated) {
          reasonText = "Reason: Face recognition failed or face mismatch detected";
        }
        setModalMessage(`Your quiz has been submitted but flagged as a cheating submission due to violations during the exam. Your score is: ${score}/${selectedQuiz.quizQuestions.length}. ${reasonText}`);
      } else {
        setModalType("success");
        setModalMessage(`Your quiz has been successfully submitted and completed without any violations. Your score is: ${score}/${selectedQuiz.quizQuestions.length}`);
      }
    } catch (error) {
      console.error('Error submitting quiz:', error);
      toast.error('Failed to submit quiz');
      setModalType("info");
      setModalMessage(`Error submitting quiz. Please try again.`);
    }
  };

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes}:${secs < 10 ? "0" : ""}${secs}`;
  };

  return (
    <div className="min-h-screen bg-[#E0E0E0] p-5 relative">
      {modalMessage === null && (
        <div>
          <video
            ref={videoRef}
            autoPlay
            className="transform scale-x-[-1] border-4 border-[#212121] fixed bottom-4 left-4 w-40 h-30"
          />
        </div>
      )}

      {modalMessage && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded shadow-lg w-full max-w-md">
            {modalMessage === "quiz" ? (
              <div className="text-center">
                <p className="text-[#616161]">
                  Quizzes are sensitive assessments. Your camera must remain on, and any browser tab switches or external actions will result in termination.
                </p>
                <button
                  onClick={() => {
                    setModalMessage(null);
                    setExamStarted(true);
                  }}
                  className="mt-4 bg-[#424242] hover:bg-[#607D8B] text-white px-4 py-2 rounded"
                >
                  Okay
                </button>
              </div>
            ) : (
              <div>
                {modalType === "success" && (
                  <div className="text-center mb-4">
                    <p className="text-green-600 font-bold text-lg mb-2">✅ Successfully Completed!</p>
                  </div>
                )}
                {modalType === "cheating" && (
                  <div className="text-center mb-4">
                    <p className="text-red-600 font-bold text-lg mb-2">⚠️ Cheating Detected!</p>
                  </div>
                )}
                <p className={`text-[#616161] mb-4 ${modalType === "cheating" ? "text-left" : "text-center"}`}>
                  {modalMessage}
                </p>
                <div className="text-center">
                  <button
                    onClick={() => {
                      stopCamera();
                      setModalMessage(null);
                      navigate(`/courseContent/${courseId}`);
                    }}
                    className={`mt-4 px-4 py-2 rounded text-white ${
                      modalType === "cheating" 
                        ? "bg-red-600 hover:bg-red-700" 
                        : "bg-[#424242] hover:bg-[#607D8B]"
                    }`}
                  >
                    Close
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {examStarted && selectedQuiz && (
        <>
          <div className="flex justify-between items-center mb-5">
            <h1 className="text-2xl font-bold text-[#616161]">{selectedQuiz.quizName}</h1>
            <p className="text-lg text-red-500 font-semibold">Time Left: {formatTime(timeLeft)}</p>
          </div>

          <div className="space-y-8" ref={examRef}>
            {selectedQuiz.quizQuestions.map((question, idx) => (
              <div key={idx} className="bg-white border border-[#212121] p-5 rounded shadow-md">
                <h2 className="font-semibold text-lg mb-3 text-[#616161]">
                  {idx + 1}. {question.question}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {question.options.map((option, optIdx) => (
                    <div
                      key={optIdx}
                      onClick={() => handleOptionClick(idx, option)}
                      className={`cursor-pointer border p-3 rounded ${
                        answers[idx] === option
                          ? "bg-green-200"
                          : "bg-[#E0E0E0] hover:bg-[#78909C]"
                      }`}
                    >
                      {option}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={handleSubmit}
            className="bg-[#424242] hover:bg-[#607D8B] text-white px-6 py-2 mt-5 rounded block ml-auto"
          >
            Submit Quiz
          </button>
        </>
      )}

      {!examStarted && !selectedQuiz && !isLoading && (
        <p className="text-center text-[#9E9E9E]">No quiz found with the given name.</p>
      )}

      <Toaster />
    </div>
  );
};

export default QuizPage;