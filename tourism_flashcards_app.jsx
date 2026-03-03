import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";

const flashcards = [
  { term: "Enthusiastic", definition: "Nhiệt tình, hăng hái" },
  { term: "Reliable", definition: "Đáng tin cậy" },
  { term: "Flexible", definition: "Linh hoạt" },
  { term: "Sincere", definition: "Chân thành" },
  { term: "Punctual", definition: "Đúng giờ" },
  { term: "Courteous", definition: "Lịch sự, nhã nhặn" },
  { term: "Front desk clerk", definition: "Nhân viên lễ tân" },
  { term: "Concierge", definition: "Người cung cấp thông tin" },
  { term: "Doorman", definition: "Nhân viên trực cửa" },
  { term: "Bellman / Porter", definition: "Người khuân vác hành lý" },
  { term: "Night auditor", definition: "Người trực đêm, xử lý tài chính" },
  { term: "Valet", definition: "Người đỗ xe cho khách" },
  { term: "Housekeeper", definition: "Người dọn phòng" },
  { term: "Room service attendant", definition: "Nhân viên dịch vụ phòng" },
  { term: "Maintenance worker", definition: "Thợ sửa chữa" },
  { term: "Operations manager", definition: "Giám đốc điều hành" },
  { term: "Food and beverage manager", definition: "Quản lý bộ phận ăn uống" },
  { term: "Banquet manager", definition: "Quản lý tổ chức sự kiện" },
  { term: "Travel agent", definition: "Nhân viên du lịch" },
  { term: "Travel sales consultant", definition: "Nhân viên đại lý du lịch" },
  { term: "Tourist information officer", definition: "Nhân viên văn phòng du lịch" },
  { term: "Tour guide", definition: "Hướng dẫn viên du lịch" },
  { term: "Tour leader", definition: "Hướng dẫn viên theo đoàn" },
  { term: "Flight attendant", definition: "Tiếp viên hàng không" },
  { term: "Ticket clerk", definition: "Nhân viên bán vé" },
  { term: "Plane", definition: "Máy bay" },
  { term: "Work shifts", definition: "Làm ca" },
  { term: "Do the late shifts", definition: "Làm ca đêm" },
  { term: "Sort out problems", definition: "Giải quyết vấn đề" },
  { term: "Arrange special services", definition: "Sắp xếp dịch vụ đặc biệt" },
  { term: "Pick up someone", definition: "Đón ai đó" },
  { term: "Check in arrivals", definition: "Làm thủ tục đến" },
  { term: "Hand out room keys", definition: "Đưa khóa phòng" },
  { term: "Take reservations", definition: "Nhận đặt chỗ" },
  { term: "Process enquiries and reservations", definition: "Xử lý yêu cầu và đặt phòng" },
  { term: "Work on a presentation", definition: "Làm bài thuyết trình" },
  { term: "Do the paperwork", definition: "Làm giấy tờ" },
  { term: "Do the accounts", definition: "Tính toán sổ sách" },
  { term: "Check guests in and out", definition: "Làm thủ tục nhận và trả phòng" },
  { term: "Look after laundry and cleaning", definition: "Giặt là và dọn dẹp" },
  { term: "Be on duty", definition: "Đang làm việc" },
  { term: "Deal with customers' complaints", definition: "Giải quyết phàn nàn của khách" }
];

export default function FlashcardApp() {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [quizMode, setQuizMode] = useState(false);
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState("");
  const [score, setScore] = useState(0);

  const nextCard = () => {
    setFlipped(false);
    setAnswer("");
    setFeedback("");
    setIndex((prev) => (prev + 1) % flashcards.length);
  };

  const prevCard = () => {
    setFlipped(false);
    setAnswer("");
    setFeedback("");
    setIndex((prev) => (prev - 1 + flashcards.length) % flashcards.length);
  };

  const shuffleCards = () => {
    setFlipped(false);
    setAnswer("");
    setFeedback("");
    const randomIndex = Math.floor(Math.random() * flashcards.length);
    setIndex(randomIndex);
  };

  const checkAnswer = () => {
    if (answer.trim().toLowerCase() === flashcards[index].term.toLowerCase()) {
      setFeedback("✅ Correct!");
      setScore(score + 1);
    } else {
      setFeedback(`❌ Correct answer: ${flashcards[index].term}`);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-4">Tourism & Hotel Flashcards</h1>

      <div className="flex gap-3 mb-4">
        <Button onClick={() => setQuizMode(false)}>Flashcard Mode</Button>
        <Button onClick={() => setQuizMode(true)}>Quiz Mode</Button>
      </div>

      {!quizMode ? (
        <>
          <motion.div
            className="w-96 h-56 cursor-pointer"
            onClick={() => setFlipped(!flipped)}
            whileTap={{ scale: 0.97 }}
          >
            <Card className="w-full h-full rounded-2xl shadow-xl flex items-center justify-center text-center p-6 bg-white">
              <CardContent>
                <p className="text-xl font-semibold">
                  {flipped ? flashcards[index].definition : flashcards[index].term}
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <div className="flex gap-4 mt-6">
            <Button onClick={prevCard}>Previous</Button>
            <Button onClick={shuffleCards}>Random</Button>
            <Button onClick={nextCard}>Next</Button>
          </div>

          <p className="mt-4 text-sm text-gray-500">
            Card {index + 1} / {flashcards.length} (Click card to flip)
          </p>
        </>
      ) : (
        <>
          <Card className="w-96 rounded-2xl shadow-xl p-6 bg-white">
            <CardContent>
              <p className="text-lg font-semibold mb-4 text-center">
                {flashcards[index].definition}
              </p>
              <Input
                placeholder="Type the English word..."
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
              />
              <Button className="mt-4 w-full" onClick={checkAnswer}>
                Check Answer
              </Button>
              {feedback && (
                <p className="mt-3 text-center font-medium">{feedback}</p>
              )}
            </CardContent>
          </Card>

          <div className="flex gap-4 mt-6">
            <Button onClick={nextCard}>Next</Button>
            <Button onClick={shuffleCards}>Random</Button>
          </div>

          <p className="mt-4 text-sm text-gray-500">
            Score: {score}
          </p>
        </>
      )}
    </div>
  );
}
