import { useState } from "react";
import BeforeAfterCompare from "./components/BeforeAfterCompare";
import InfographicSection from "./components/InfographicSection";
import MoodQuiz from "./components/MoodQuiz";
import { useBakeryAudio } from "./hooks/useBakeryAudio";

export default function App() {
  const { isPlaying, toggleAudio } = useBakeryAudio();
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [formFeedback, setFormFeedback] = useState("");
  const [shareText, setShareText] = useState("Sao chép liên kết chiến dịch");

  const handleVoucherSubmit = (e) => {
    e.preventDefault();
    const code = "FG2026-" + Math.random().toString(36).substring(2, 6).toUpperCase();
    setFormFeedback(`Cảm ơn ${customerName.trim()}! Mã ưu đãi 30% của bạn là: ${code}`);
    setCustomerName("");
    setCustomerEmail("");
  };

  const handleCopyShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setShareText("Đã sao chép liên kết!");
    } catch {
      setShareText("Đã sẵn sàng chia sẻ!");
    }
    setTimeout(() => setShareText("Sao chép liên kết chiến dịch"), 2500);
  };

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <a href="#hero" className="brand-logo" aria-label="Fresh Garden Trang chủ">
            <img
              src="/assets/fg-logo.png"
              alt="Fresh Garden Logo"
              className="logo-img"
            />
            <span className="logo-text">
              <strong>Fresh Garden</strong>
              <small>Chiến dịch Tái định vị 2026</small>
            </span>
          </a>

          <nav className="main-nav" aria-label="Điều hướng chính">
            <a href="#story">Câu chuyện</a>
            <a href="#infographic">Dấu ấn &amp; Cam kết</a>
            <a href="#quiz">Chọn vị bánh</a>
            <a href="#voucher">Nhận ưu đãi</a>
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className={`audio-pill${isPlaying ? " is-playing" : ""}`}
              aria-pressed={isPlaying}
              onClick={toggleAudio}
            >
              <span className="audio-dot" />
              <span className="audio-label">
                {isPlaying ? "Âm thanh tiệm bánh: Đang bật" : "Âm thanh tiệm bánh: Tắt"}
              </span>
            </button>
          </div>
        </div>
      </header>

      <main>
        <section id="hero" className="hero-section">
          <div className="container hero-grid">
            <div className="hero-content">
              <p className="eyebrow">CHIẾN DỊCH TÁI ĐỊNH VỊ THƯƠNG HIỆU 2026</p>
              <h1>
                Tươi vị tự nhiên.
                <br />
                <em>Chạm nhịp sống mới.</em>
              </h1>
              <p className="hero-desc">
                Sau hơn 15 năm đồng hành cùng bữa sáng Việt với thông điệp{" "}
                <strong>“Bánh tươi mỗi ngày”</strong>, Fresh Garden chính thức bước vào
                chương mới: kết hợp nghệ thuật bánh tươi thủ công và không gian Café hiện
                đại dành cho thế hệ trẻ sống xanh, tinh tế.
              </p>

              <div className="hero-cta-group">
                <a href="#story" className="btn btn-primary">
                  Khám phá diện mạo mới
                </a>
                <a href="#quiz" className="btn btn-outline">
                  Tìm vị bánh hợp gu
                </a>
              </div>

              <div className="audio-player-card">
                <button
                  type="button"
                  className="play-circle"
                  aria-label="Phát âm thanh không khí tiệm bánh"
                  onClick={toggleAudio}
                >
                  <span>{isPlaying ? "❚❚" : "▶"}</span>
                </button>
                <div className="audio-meta">
                  <strong>Nhạc nền: Buổi sáng tại Fresh Garden</strong>
                  <small>
                    {isPlaying
                      ? "Đang phát: Giai điệu acoustic buổi sáng tại Fresh Garden"
                      : "Nhấn để nghe giai điệu acoustic & âm thanh lò bánh"}
                  </small>
                </div>
                <div
                  className={`audio-waves${isPlaying ? " is-playing" : ""}`}
                  aria-hidden="true"
                >
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            </div>

            <div className="hero-visual">
              <div className="image-frame">
                <img
                  src="/assets/hero-bakery.jpg"
                  alt="Không gian Fresh Garden Bakery & Café mới với bánh tươi và ánh nắng sáng"
                />
                <div className="image-caption">
                  <span>Không gian mới 2026</span>
                  <strong>Tiệm bánh tươi &amp; Cà phê</strong>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="story" className="story-section">
          <div className="container story-grid">
            <div className="story-text">
              <p className="eyebrow">CÂU CHUYỆN TÁI ĐỊNH VỊ</p>
              <h2>
                Khi chiếc bánh quen thuộc
                <br />
                lắng nghe nhịp sống mới
              </h2>
              <p>
                Từ những ngày đầu tháng 12/2010, Fresh Garden lớn lên cùng những buổi sáng
                vội vã mua vội ổ bánh mì nóng hay những tối quây quần bên chiếc bánh kem sinh
                nhật ngọt dịu. Sự thân thuộc ấy đã gắn bó với nhiều thế hệ khách hàng.
              </p>
              <p>
                Thế nhưng, thói quen thưởng thức hôm nay đang thay đổi: người trẻ không chỉ
                ghé mua rồi đi, mà tìm kiếm một góc quán yên tĩnh để trò chuyện, ưu tiên vị
                ngọt thanh lành mạnh và quan tâm đến bao bì thân thiện môi trường. Cuộc tái
                định vị năm 2026 ra đời từ mong muốn ấy — giữ trọn sự tận tâm nghề bánh,
                nhưng mở ra một không gian sống chậm và tinh tế hơn.
              </p>

              <div className="rebrand-pillars">
                <div className="pillar-item">
                  <span className="pillar-num">01</span>
                  <div>
                    <strong>Giữ trọn hương vị ký ức</strong>
                    <p>
                      Tiếp tục trau chuốt những dòng bánh gắn liền tên tuổi như bánh kem
                      tươi, bánh cuộn Hokkaido mềm mịn.
                    </p>
                  </div>
                </div>
                <div className="pillar-item">
                  <span className="pillar-num">02</span>
                  <div>
                    <strong>Mở lối trải nghiệm vị giác mới</strong>
                    <p>
                      Kết hợp bánh thủ công ít ngọt cùng menu cà phê – trà trái cây trong
                      không gian xanh xô thơm thư thái.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <BeforeAfterCompare />
          </div>
        </section>

        <InfographicSection />

        <MoodQuiz />

        <section id="voucher" className="cta-section">
          <div className="container cta-box">
            <div className="cta-info">
              <p className="eyebrow">TRẢI NGHIỆM DIỆN MẠO MỚI</p>
              <h2>Nhận mã ưu đãi giảm 30% cho lần ghé đầu tiên</h2>
              <p>
                Đăng ký để nhận mã ưu đãi trải nghiệm dòng bánh đặc trưng 2026 tại các cửa
                hàng Fresh Garden mới và chia sẻ chiến dịch cùng bạn bè.
              </p>
              <div className="share-row">
                <span>Lan tỏa chiến dịch:</span>
                <button
                  type="button"
                  className="share-btn"
                  onClick={handleCopyShare}
                >
                  {shareText}
                </button>
              </div>
            </div>

            <form className="voucher-form" onSubmit={handleVoucherSubmit}>
              <label htmlFor="customerName">Họ và tên</label>
              <input
                id="customerName"
                type="text"
                placeholder="Ví dụ: Minh Anh"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                required
              />

              <label htmlFor="customerEmail">Email nhận mã</label>
              <input
                id="customerEmail"
                type="email"
                placeholder="minhanh@example.com"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                required
              />

              <button type="submit" className="btn btn-primary btn-full">
                Nhận mã ưu đãi ngay
              </button>
              <p className="form-feedback" aria-live="polite">
                {formFeedback}
              </p>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p>
            <strong>Fresh Garden — Chiến dịch Tái định vị thương hiệu 2026</strong> (Sản
            phẩm mẫu phục vụ học phần Truyền thông đa phương tiện).
          </p>
          <p>
            Tích hợp 5 phương tiện: Chữ · Hình ảnh · Âm thanh · Đồ họa thông tin · Trình
            tương tác.
          </p>
        </div>
      </footer>
    </>
  );
}
