"use client";

import { useMemo, useState } from "react";
import { twoDigitFrequencies } from "../lib/lottery.mjs";

const months = ["ม.ค.", "ก.พ.", "มี.ค.", "เม.ย.", "พ.ค.", "มิ.ย.", "ก.ค.", "ส.ค.", "ก.ย.", "ต.ค.", "พ.ย.", "ธ.ค."];
function formatDate(date) {
  const [day, month, year] = date.split("/");
  return `${Number(day)} ${months[Number(month) - 1]} ${year}`;
}

export default function Dashboard({ draws }) {
  const [range, setRange] = useState("all");
  const [query, setQuery] = useState("");
  const [visible, setVisible] = useState(10);
  const selected = useMemo(() => range === "all" ? draws : draws.slice(0, Number(range)), [draws, range]);
  const frequencies = useMemo(() => twoDigitFrequencies(selected), [selected]);
  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return selected.filter((draw) =>
      [draw.date, draw.weekday, draw.firstPrize, draw.twoDigit, draw.threeDigit].some((value) => value.toLowerCase().includes(term))
    );
  }, [selected, query]);
  const latest = draws[0];
  const top = frequencies.slice(0, 8);
  const max = top[0].count;

  function changeRange(event) {
    setRange(event.target.value);
    setVisible(10);
  }

  return (
    <>
      <header className="topbar">
        <div className="topbar-inner">
          <a className="brand" href="#" aria-label="Lotto Lens หน้าแรก"><span className="brand-icon">✳</span><span>lotto<span className="brand-accent">lens</span><small>THAILAND LOTTERY STATS</small></span></a>
          <span className="header-note"><span className="status-dot" /> DATA EXPLORER</span>
        </div>
      </header>
      <main className="container">
        <div className="intro">
          <div>
            <div className="eyebrow"><span /> THE NUMBERS, IN PERSPECTIVE</div>
            <h1>ดูสถิติ <em>ให้เห็นภาพ</em></h1>
            <p>สำรวจผลสลากกินแบ่งรัฐบาลย้อนหลัง ผ่านตัวเลขและสถิติที่เข้าใจง่าย</p>
          </div>
          <div className="range-control">
            <label htmlFor="range">ช่วงข้อมูลที่วิเคราะห์</label>
            <select id="range" value={range} onChange={changeRange}>
              <option value="all">ทุกงวด ({draws.length} งวด)</option>
              <option value="50">50 งวดล่าสุด</option>
              <option value="100">100 งวดล่าสุด</option>
            </select>
          </div>
        </div>

        <section className="summary-grid" aria-label="ภาพรวมข้อมูล">
          <article className="latest-card">
            <div className="card-kicker"><span className="sparkle">✳</span> ผลรางวัลล่าสุดในไฟล์ <span className="latest-pill">LATEST DRAW</span></div>
            <div className="latest-date">{formatDate(latest.date)} <span>· วัน{latest.weekday}</span></div>
            <div className="latest-numbers">
              <div><span>รางวัลที่ 1</span><strong>{latest.firstPrize}</strong></div>
              <div className="latest-divider" />
              <div><span>เลข 2 ตัว</span><strong>{latest.twoDigit}</strong></div>
              <div className="latest-divider" />
              <div><span>ท้าย 3 ตัวรางวัลที่ 1</span><strong>{latest.threeDigit}</strong></div>
            </div>
            <div className="card-bottom"><span>ข้อมูลจากไฟล์ lotto_history.csv</span><span>↗</span></div>
          </article>
          <article className="metric-card">
            <div className="metric-icon">▦</div>
            <div className="metric-label">จำนวนงวดที่วิเคราะห์</div>
            <div className="metric-value">{selected.length}<span> งวด</span></div>
            <p>{formatDate(selected[selected.length - 1].date)} – {formatDate(selected[0].date)}</p>
          </article>
          <article className="metric-card">
            <div className="metric-icon pink">✺</div>
            <div className="metric-label">เลข 2 ตัวที่พบบ่อยสุด</div>
            <div className="metric-value">{frequencies[0].number}<span className="count-badge">{frequencies[0].count} ครั้ง</span></div>
            <p>เมื่อจำนวนเท่ากัน เรียงตามเลขน้อยก่อน</p>
          </article>
        </section>

        <div className="section-heading">
          <div><div className="eyebrow"><span /> A CLOSER LOOK</div><h2>เจาะลึกตัวเลข</h2><p>ดูความถี่และสำรวจผลรางวัลในช่วงที่เลือก</p></div>
          <span className="section-index">01 — OVERVIEW</span>
        </div>
        <div className="content-grid">
          <section className="panel frequency-panel">
            <div className="panel-heading"><div><h3>เลข 2 ตัวที่พบบ่อย</h3><p>8 อันดับแรก จาก {selected.length} งวด</p></div><span className="panel-icon">↗</span></div>
            <div className="chart" aria-label="ความถี่เลขสองตัว">
              {top.map((item, index) => (
                <div className="bar-row" key={item.number}>
                  <span className="bar-rank">{String(index + 1).padStart(2, "0")}</span>
                  <strong>{item.number}</strong>
                  <div className="bar-track"><div className={`bar-fill ${index === 0 ? "first" : ""}`} style={{ width: `${item.count / max * 100}%` }} /></div>
                  <span className="bar-count">{item.count} <small>ครั้ง</small></span>
                </div>
              ))}
            </div>
            <div className="panel-foot">ความถี่จากข้อมูลย้อนหลัง ไม่ใช่การคาดการณ์</div>
          </section>
          <section className="panel history-panel">
            <div className="panel-heading history-heading"><div><h3>ผลรางวัลย้อนหลัง</h3><p>แสดง {filtered.length} งวดที่ตรงกับการค้นหา</p></div><span className="panel-icon">↗</span></div>
            <label className="search"><span aria-hidden="true">⌕</span><span className="sr-only">ค้นหาผลรางวัล</span><input value={query} onChange={(event) => { setQuery(event.target.value); setVisible(10); }} placeholder="ค้นหาวันที่หรือเลขรางวัล..." /></label>
            <div className="table-scroll">
              <table>
                <thead><tr><th>งวดวันที่</th><th>รางวัลที่ 1</th><th>2 ตัว</th><th>ท้าย 3 ตัว*</th></tr></thead>
                <tbody>{filtered.slice(0, visible).map((draw) => <tr key={draw.date}><td><strong>{formatDate(draw.date)}</strong><small>วัน{draw.weekday}</small></td><td className="number">{draw.firstPrize}</td><td><span className="number-tag">{draw.twoDigit}</span></td><td className="number muted">{draw.threeDigit}</td></tr>)}</tbody>
              </table>
              {filtered.length === 0 && <p className="empty">ไม่พบผลรางวัลที่ตรงกับการค้นหา</p>}
            </div>
            <div className="history-bottom"><span>* เลขท้าย 3 ตัวของรางวัลที่ 1</span>{visible < filtered.length && <button type="button" onClick={() => setVisible((value) => value + 10)}>แสดงเพิ่มเติม ↓</button>}</div>
          </section>
        </div>
        <div className="disclaimer"><span>✳</span><p><strong>ดูข้อมูลอย่างเข้าใจ</strong> สถิติในอดีตไม่ได้ทำนายผลในอนาคต โปรดใช้ข้อมูลเพื่อการศึกษาและตรวจสอบผลกับแหล่งทางการ</p></div>
      </main>
      <footer><div><span><strong>lotto<span>lens</span></strong> <i> / </i> สถิติที่เล่าเรื่องได้</span><span>MADE FOR CURIOUS MINDS ✳</span></div></footer>
    </>
  );
}
