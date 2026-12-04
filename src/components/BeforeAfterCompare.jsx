import { useState } from "react";

const STAGES = {
  old: {
    badge: "GIAI ĐOẠN 2010 – 2025",
    title: "100+ cửa hàng cùng slogan “Bánh tươi mỗi ngày”",
    desc: "Ra đời từ 12/2010, Fresh Garden ghi dấu ấn với bánh kem sinh nhật ngọt dịu, bánh mì tươi tiện lợi và đội ngũ gần 1.000 nhân sự.",
    points: [
      "Mô hình mua mang đi là chủ đạo",
      "Bao bì nilon & hộp nhựa tiện lợi",
      "Thông điệp: “Bánh tươi mỗi ngày”"
    ],
    img: "/assets/fg-caramel.png",
    imgAlt: "Sản phẩm bánh kem Fresh Garden",
    isProduct: true
  },
  new: {
    badge: "TÁI ĐỊNH VỊ 2026",
    title: "Không gian Tiệm bánh tươi & Cà phê hiện đại",
    desc: "Kế thừa chất lượng hơn 15 năm nhưng làm mới toàn bộ trải nghiệm: tối giản, sống xanh và gắn kết thế hệ trẻ.",
    points: [
      "Thông điệp mới: “Tươi vị tự nhiên – Chạm nhịp sống mới”",
      "Hộp giấy tái chế & bao bì thân thiện môi trường",
      "Kết hợp thưởng thức bánh thủ công cùng cà phê & trà tại chỗ"
    ],
    img: "/assets/new-packaging.jpg",
    imgAlt: "Diện mạo bao bì xanh và sản phẩm mới Fresh Garden 2026",
    isProduct: false
  }
};

export default function BeforeAfterCompare() {
  const [activeTab, setActiveTab] = useState("new");
  const current = STAGES[activeTab];

  return (
    <div className="compare-wrapper">
      <div className="evolution-tabs" role="tablist" aria-label="So sánh trước và sau tái định vị">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "old"}
          className={`evo-tab${activeTab === "old" ? " is-active" : ""}`}
          onClick={() => setActiveTab("old")}
        >
          Giai đoạn 2010–2025
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "new"}
          className={`evo-tab${activeTab === "new" ? " is-active" : ""}`}
          onClick={() => setActiveTab("new")}
        >
          Diện mạo 2026
        </button>
      </div>

      <div className="evolution-card">
        <div className={`evolution-media${current.isProduct ? " is-product" : ""}`}>
          <img src={current.img} alt={current.imgAlt} />
        </div>
        <div className="evolution-body">
          <span className={`evo-badge${activeTab === "old" ? " is-old" : ""}`}>
            {current.badge}
          </span>
          <h3>{current.title}</h3>
          <p>{current.desc}</p>
          <ul className="evo-list">
            {current.points.map((pt) => (
              <li key={pt}>{pt}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
