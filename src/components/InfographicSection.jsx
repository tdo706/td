import { KPI_STATS, METRICS_DATA } from "../data/campaignData";

export default function InfographicSection() {
  return (
    <section id="infographic" className="infographic-section">
      <div className="container">
        <div className="section-header-center">
          <p className="eyebrow">DẤU ẤN &amp; CAM KẾT 2026</p>
          <h2>Bức tranh số liệu của Fresh Garden</h2>
          <p className="section-sub">
            Tổng hợp quy mô hệ thống hiện có và 3 chỉ số chuyển đổi trọng tâm trong chiến
            dịch tái định vị.
          </p>
        </div>

        <div className="kpi-grid">
          {KPI_STATS.map((stat) => (
            <div key={stat.label} className="kpi-card">
              <div className="kpi-value">{stat.value}</div>
              <div className="kpi-label">{stat.label}</div>
              <p className="kpi-detail">{stat.detail}</p>
            </div>
          ))}
        </div>

        <div className="info-metrics-grid">
          {METRICS_DATA.map((item) => (
            <div key={item.title} className="metric-card">
              <div className="metric-ring" style={{ "--pct": item.pct }}>
                <span>{item.label}</span>
              </div>
              <h4>{item.title}</h4>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
