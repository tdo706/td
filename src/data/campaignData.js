export const KPI_STATS = [
  {
    value: "15+",
    label: "Năm phát triển",
    detail: "Thành lập từ tháng 12/2010"
  },
  {
    value: "100+",
    label: "Cửa hàng & đại lý",
    detail: "Phủ khắp các tỉnh phía Bắc"
  },
  {
    value: "~1.000",
    label: "Nhân sự tâm huyết",
    detail: "Dây chuyền khép kín hiện đại"
  },
  {
    value: "04",
    label: "Đối tác nguyên liệu",
    detail: "Anchor · Meiji · Vivo · Komplet"
  }
];

export const METRICS_DATA = [
  {
    pct: 100,
    label: "100%",
    title: "Bơ & Sữa tự nhiên",
    desc: "Không dùng bơ thực vật công nghiệp trong dòng bánh đặc trưng mới."
  },
  {
    pct: 30,
    label: "-30%",
    title: "Giảm đường tinh luyện",
    desc: "Cân bằng vị ngọt thanh tự nhiên phù hợp xu hướng ăn uống lành mạnh."
  },
  {
    pct: 85,
    label: "85%",
    title: "Bao bì tái chế",
    desc: "Chuyển đổi hộp giấy tái chế & túi phân hủy sinh học tại toàn hệ thống."
  }
];

export const QUIZ_QUESTIONS = [
  {
    question: "Buổi sáng hôm nay của bạn bắt đầu thế nào?",
    options: [
      { text: "Bận rộn, cần nạp năng lượng nhanh cho ngày mới", type: "energy" },
      { text: "Thư thả, muốn ngồi nhâm nhi cà phê và đọc sách", type: "chill" },
      { text: "Ưu tiên ăn uống nhẹ nhàng, ít ngọt & thanh mát", type: "green" }
    ]
  },
  {
    question: "Bạn thích hương vị và kết cấu bánh như thế nào?",
    options: [
      { text: "Vỏ giòn rụm nhiều lớp, thơm bơ (Bánh sừng bò)", type: "energy" },
      { text: "Mềm mịn, béo thanh hòa quyện caramel (Bánh kem tươi)", type: "chill" },
      { text: "Bông xốp nhẹ nhàng, ngọt dịu ít đường (Bánh Mây sữa)", type: "green" }
    ]
  },
  {
    question: "Thức uống đi kèm lý tưởng nhất với bạn là?",
    options: [
      { text: "Cà phê cam sả mát lạnh, tỉnh táo", type: "energy" },
      { text: "Trà sữa trà xanh ít đường", type: "chill" },
      { text: "Trà trái cây nhiệt đới tươi mát", type: "green" }
    ]
  }
];

export const QUIZ_RESULTS = {
  energy: {
    tag: "BỮA SÁNG NĂNG ĐỘNG",
    title: "Bánh sừng bò bơ thơm & Cà phê cam sả",
    desc: "Lớp vỏ ngàn lớp giòn rụm từ bơ tự nhiên kết hợp cà phê cam sả thanh mát giúp bạn khởi đầu ngày mới tràn đầy năng lượng.",
    img: "/assets/hero-bakery.jpg"
  },
  chill: {
    tag: "BUỔI CHIỀU THƯ THÁI",
    title: "Bánh kem Caramel muối hồng & Trà sữa trà xanh",
    desc: "Vị ngọt thanh hòa quyện caramel muối hồng tinh tế — lựa chọn vừa vặn cho một buổi chiều chậm lại.",
    img: "/assets/fg-caramel.png"
  },
  green: {
    tag: "LỰA CHỌN THANH NHẸ",
    title: "Bánh kem Mây sữa ít ngọt & Trà trái cây nhiệt đới",
    desc: "Giảm 30% đường tinh luyện, kết cấu nhẹ bồng bềnh và đóng gói bằng hộp giấy thân thiện môi trường.",
    img: "/assets/fg-may-sua.png"
  }
};
