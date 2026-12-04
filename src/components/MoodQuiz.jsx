import { useState } from "react";
import { QUIZ_QUESTIONS, QUIZ_RESULTS } from "../data/campaignData";

const INITIAL_SCORE = { energy: 0, chill: 0, green: 0 };

export default function MoodQuiz() {
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(INITIAL_SCORE);

  const isDone = step >= QUIZ_QUESTIONS.length;
  const progressPct = isDone
    ? 100
    : ((step + 1) / QUIZ_QUESTIONS.length) * 100;

  const handleSelect = (type) => {
    setScore((prev) => ({ ...prev, [type]: prev[type] + 1 }));
    setStep((prev) => prev + 1);
  };

  const handleReset = () => {
    setStep(0);
    setScore(INITIAL_SCORE);
  };

  const bestType = Object.keys(score).reduce((a, b) =>
    score[a] >= score[b] ? a : b
  );
  const result = QUIZ_RESULTS[bestType];

  return (
    <section id="quiz" className="quiz-section">
      <div className="container">
        <div className="section-header-center">
          <p className="eyebrow">TRẢI NGHIỆM CÁ NHÂN HÓA</p>
          <h2>Hôm nay tâm trạng bạn hợp với chiếc bánh nào?</h2>
          <p className="section-sub">
            Trả lời nhanh 3 câu hỏi để nhận gợi ý combo bánh &amp; nước từ thực đơn mới.
          </p>
        </div>

        <div className="quiz-card">
          <div className="quiz-progress">
            <div
              className="quiz-progress-bar"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <div id="quizBody">
            {!isDone ? (
              <>
                <div className="quiz-step-label">
                  CÂU HỎI {step + 1} / {QUIZ_QUESTIONS.length}
                </div>
                <h3 className="quiz-question">{QUIZ_QUESTIONS[step].question}</h3>
                <div className="quiz-options">
                  {QUIZ_QUESTIONS[step].options.map((opt) => (
                    <button
                      key={opt.text}
                      type="button"
                      className="quiz-opt-btn"
                      onClick={() => handleSelect(opt.type)}
                    >
                      {opt.text}
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <div className="quiz-result">
                <img src={result.img} alt={result.title} />
                <div>
                  <span className="quiz-result-tag">{result.tag}</span>
                  <h3>{result.title}</h3>
                  <p>{result.desc}</p>
                  <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                    <a href="#voucher" className="btn btn-primary">
                      Nhận ưu đãi 30% cho gợi ý này
                    </a>
                    <button
                      type="button"
                      className="btn btn-outline"
                      onClick={handleReset}
                    >
                      Chọn lại từ đầu
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
