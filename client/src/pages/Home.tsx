/**
 * Design philosophy: ห้องสมุดแสงจันทร์ — dark editorial mysticism.
 * The page is intentionally asymmetric, tactile, and calm: the interface
 * should feel like opening a well-kept divination manuscript, not a dashboard.
 */

import { FormEvent, useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  CircleDot,
  Eye,
  Heart,
  RotateCcw,
  Sparkles,
  WalletCards,
  WandSparkles,
} from "lucide-react";
import { analyseNumber, getPairs, type NumerologyAnalysis, type PairMeaning, type ReadingCategory } from "@/lib/numerology";

const CATEGORY_META: Record<ReadingCategory, { icon: typeof Sparkles; tone: string }> = {
  "การสื่อสาร": { icon: Eye, tone: "gold" },
  "การเงิน": { icon: WalletCards, tone: "green" },
  "ความรัก": { icon: Heart, tone: "rose" },
  "ความก้าวหน้า": { icon: ArrowRight, tone: "amber" },
  "สมดุลใจ": { icon: CircleDot, tone: "blue" },
  "ความสร้างสรรค์": { icon: Sparkles, tone: "violet" },
  "วินัย": { icon: BookOpen, tone: "slate" },
  "ลางสังหรณ์": { icon: WandSparkles, tone: "copper" },
  "การเปลี่ยนผ่าน": { icon: RotateCcw, tone: "mist" },
};

function formatThaiNumber(number: string) {
  return `${number.slice(0, 3)} ${number.slice(3, 6)} ${number.slice(6)}`;
}

function ScoreRing({ score }: { score: number }) {
  return (
    <div className="score-ring" style={{ "--score": `${score * 3.6}deg` } as React.CSSProperties}>
      <div className="score-ring__inner">
        <span className="score-ring__number">{score}</span>
        <span className="score-ring__label">พลังรวม</span>
      </div>
    </div>
  );
}

function PairCard({ pair, index }: { pair: PairMeaning; index: number }) {
  const [open, setOpen] = useState(index === 0);
  return (
    <article className={`pair-card ${open ? "is-open" : ""}`} style={{ "--delay": `${index * 55}ms` } as React.CSSProperties}>
      <button className="pair-card__trigger" onClick={() => setOpen((current) => !current)} aria-expanded={open}>
        <span className="pair-card__index">0{index + 1}</span>
        <span className="pair-card__digits">{pair.pair}</span>
        <span className="pair-card__title">{pair.title}</span>
        <span className={`pair-card__score score-${pair.score}`}>{pair.score}/5</span>
        <ChevronDown className="pair-card__chevron" size={18} aria-hidden="true" />
      </button>
      {open && (
        <div className="pair-card__body">
          <p className="pair-card__summary">{pair.summary}</p>
          {pair.sourceMeaning && <div className="pair-card__source"><span>แก่นความหมายของคู่เลข</span><p>{pair.sourceMeaning}</p></div>}
          <div className="pair-card__columns">
            <div>
              <span className="eyebrow eyebrow--small">ด้านส่งเสริม</span>
              <p>{pair.strength}</p>
            </div>
            <div>
              <span className="eyebrow eyebrow--small eyebrow--copper">ควรมีสติ</span>
              <p>{pair.caution}</p>
            </div>
          </div>
          <div className="tag-row">
            {pair.tags.map((tag) => <span className="mini-tag" key={tag}>{tag}</span>)}
          </div>
        </div>
      )}
    </article>
  );
}

function ReadingResults({ analysis, onReset }: { analysis: NumerologyAnalysis; onReset: () => void }) {
  const previewPairs = useMemo(() => getPairs(analysis.number), [analysis.number]);
  return (
    <section id="results" className="results-section">
      <div className="section-heading section-heading--results">
        <div>
          <span className="eyebrow">THE READING / คำพยากรณ์</span>
          <h2>หน้าที่ซ่อนอยู่ใน<br /><em>เบอร์ของคุณ</em></h2>
        </div>
        <div className="reading-number">
          <span className="eyebrow eyebrow--small">เบอร์ที่เปิดอ่าน</span>
          <strong>{formatThaiNumber(analysis.number)}</strong>
          <button onClick={onReset}><RotateCcw size={14} /> อ่านเบอร์ใหม่</button>
        </div>
      </div>

      <div className="overview-layout">
        <div className="overview-card">
          <div className="overview-card__topline"><span className="stamp">ฉบับอ่านจากคู่เลข</span><span>0{previewPairs.length} คู่</span></div>
          <div className="overview-card__main">
            <ScoreRing score={analysis.score} />
            <div className="overview-copy">
              <span className="eyebrow eyebrow--small">ภาพรวมของพลัง</span>
              <h3>{analysis.level}</h3>
              <p>{analysis.overview}</p>
            </div>
          </div>
          <div className="mantra"><Sparkles size={16} /><span>คำเตือนใจ · {analysis.mantra}</span></div>
        </div>

        <div className="category-panel">
          <span className="eyebrow eyebrow--small">แกนพลังที่ปรากฏ</span>
          <div className="category-list">
            {analysis.topCategories.map(({ label, value }) => {
              const MetaIcon = CATEGORY_META[label].icon;
              return (
                <div className="category-row" key={label}>
                  <span className={`category-icon category-icon--${CATEGORY_META[label].tone}`}><MetaIcon size={17} /></span>
                  <span className="category-label">{label}</span>
                  <span className="category-bar"><span style={{ width: `${Math.min(100, value * 4)}%` }} /></span>
                  <strong>{value}</strong>
                </div>
              );
            })}
          </div>
          <p className="muted-note">ค่านี้ใช้เพื่อจัดลำดับธีมที่ปรากฏบ่อยในเลขคู่ ไม่ใช่คะแนนชะตาชีวิตแบบตายตัว</p>
        </div>
      </div>

      <div className="insight-grid">
        <div className="insight-card insight-card--strength">
          <div className="insight-card__header"><span className="insight-mark"><Check size={16} /></span><span className="eyebrow eyebrow--small">พลังที่ส่งเสริม</span></div>
          <div className="insight-card__list">{analysis.strengths.length ? analysis.strengths.map((item: string) => <p key={item}>{item}</p>) : <p>ความสมดุลคือจุดแข็งของเบอร์นี้</p>}</div>
        </div>
        <div className="insight-card insight-card--watch">
          <div className="insight-card__header"><span className="insight-mark"><Eye size={16} /></span><span className="eyebrow eyebrow--small eyebrow--copper">จุดที่ควรมีสติ</span></div>
          <div className="insight-card__list">{analysis.watchouts.length ? analysis.watchouts.map((item: string) => <p key={item}>{item}</p>) : <p>ยังไม่พบจุดที่ต้องระวังเป็นพิเศษ</p>}</div>
        </div>
      </div>

      <div className="pairs-heading">
        <div><span className="eyebrow">PAIR BY PAIR / อ่านทีละคู่</span><h3>หกจังหวะที่กำลังเล่าเรื่อง</h3></div>
        <p>เราไม่นับสามตัวแรกเป็นความหมายหลัก<br />แล้วอ่านพลังต่อเนื่องตั้งแต่หลักที่ 4</p>
      </div>
      <div className="pair-list">
        {analysis.pairs.map((pair: PairMeaning, index: number) => <PairCard pair={pair} index={index} key={`${pair.pair}-${index}`} />)}
      </div>

      <div className="suitable-card">
        <div className="suitable-card__label"><BriefcaseBusiness size={19} /><span className="eyebrow eyebrow--small">เหมาะกับใคร / อาชีพแบบไหน</span></div>
        <div className="suitable-card__content">
          <h3>คนที่เดินด้วย<br /><em>ความตั้งใจ</em></h3>
          <div className="career-list">
            {analysis.suitableFor.map((career: string) => <span key={career}>{career}</span>)}
          </div>
          <p>ชุดอาชีพนี้เป็นการจับคู่จากธีมที่ปรากฏในเลขคู่ เพื่อใช้เป็นแนวทางสะท้อนจุดแข็งของตัวเอง ไม่ได้หมายความว่าคุณจำเป็นต้องเลือกเส้นทางใดเส้นทางหนึ่ง</p>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const [phone, setPhone] = useState("");
  const [analysis, setAnalysis] = useState<NumerologyAnalysis | null>(null);
  const [error, setError] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const normalized = phone.replace(/\D/g, "");
    if (normalized.length !== 10) {
      setError("กรุณากรอกเบอร์มือถือให้ครบ 10 ตัวเลข");
      return;
    }
    setError("");
    setPhone(normalized);
    setAnalysis(analyseNumber(normalized));
    window.setTimeout(() => document.getElementById("results")?.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
  };

  const reset = () => {
    setAnalysis(null);
    setPhone("");
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="site-shell">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="เลขศาสตร์.com หน้าหลัก">
          <img src="/manus-storage/likhitlekha-seal_194682c3.png" alt="" className="brand__seal" />
          <span className="brand__copy"><strong>เลขศาสตร์.com</strong><small>THE NUMBER MANUSCRIPT</small></span>
        </a>
        <nav className="header-nav" aria-label="เมนูหลัก">
          <a href="#how-it-works">วิธีอ่าน</a>
          <a href="#results">ผลทำนาย</a>
          <span className="header-nav__status"><span /> อ่านฟรี · ไม่เก็บเบอร์</span>
        </nav>
      </header>

      <section id="top" className="hero-section">
        <div className="hero-section__image" aria-hidden="true" />
        <div className="hero-orbit hero-orbit--one" aria-hidden="true" />
        <div className="hero-orbit hero-orbit--two" aria-hidden="true" />
        <div className="hero-content">
          <div className="hero-copy">
            <span className="eyebrow eyebrow--hero">ศาสตร์แห่งคู่เลข · ฉบับเลขศาสตร์.com</span>
            <h1>ทุกเบอร์มีเรื่องเล่า<br /><em>ให้ตัวเลขเป็นคนเล่า</em></h1>
            <p className="hero-description">ตัวเลขที่คุณกดโทรออกทุกวัน อาจกำลังบอกเล่าจังหวะบางอย่างของชีวิตให้คุณฟังอยู่เงียบ ๆ เปิดหน้าคำพยากรณ์ แล้วปล่อยให้ความหมายของแต่ละคู่เลขค่อย ๆ เผยตัวออกมาเป็นภาพรวมของคุณ</p>
            <div className="hero-promise"><span><Check size={14} /> อ่านเป็นคู่ ไม่ตัดสินจากผลรวมอย่างเดียว</span><span><Check size={14} /> สรุปให้เห็นทั้งพลังเด่นและจุดที่ควรมีสติ</span></div>
          </div>

          <div className="oracle-form-card">
            <div className="oracle-form-card__seal"><img src="/manus-storage/likhitlekha-seal_194682c3.png" alt="ตราลิขิตเลขา" /></div>
            <span className="eyebrow eyebrow--small">เปิดหน้าคำพยากรณ์</span>
            <h2>เบอร์ของคุณ<br /><em>กำลังบอกอะไร</em></h2>
            <div className="oracle-card__ritual"><span>บทที่ 01</span><span className="oracle-card__ritual-line" /><span>เปิดม่านตัวเลข</span></div>
            <form onSubmit={handleSubmit} noValidate>
              <label htmlFor="phone">ใส่ตัวเลขที่ติดตัวคุณทุกวัน</label>
              <div className={`phone-input ${error ? "phone-input--error" : ""}`}>
                <input id="phone" inputMode="numeric" autoComplete="tel" maxLength={10} value={phone} onChange={(event) => setPhone(event.target.value.replace(/\D/g, "").slice(0, 10))} placeholder="กรอกตัวเลข 10 หลัก" aria-describedby={error ? "phone-error" : "phone-hint"} />
              </div>
              {error ? <p id="phone-error" className="form-error">{error}</p> : <p id="phone-hint" className="form-hint">ตัวเลข 10 หลัก · อ่านจากหลักที่ 4 ถึงหลักสุดท้าย · ไม่บันทึกข้อมูล</p>}
              <button className="primary-button" type="submit"><span>เปิดคำทำนาย</span><ArrowRight size={18} /></button>
            </form>
          </div>
        </div>
        <div className="hero-bottom-note"><span>01 / 03</span><span className="hero-bottom-note__line" /><span>เริ่มต้นจากตัวเลขที่อยู่ใกล้ตัวที่สุด</span><ArrowDown size={16} /></div>
      </section>

      <section id="how-it-works" className="method-section">
        <div className="method-intro"><span className="eyebrow">THE METHOD / วิธีอ่าน</span><span className="section-page-mark">เล่มที่ 01 · เปิดจากคู่เลข</span><h2>ไม่ใช่คำตัดสิน<br /><em>แต่คือกระจกอีกบาน</em></h2><p>ศาสตร์ตัวเลขไม่ได้บอกว่าชีวิตของคุณจะต้องเป็นเช่นไร หากเป็นเหมือนหน้ากระดาษที่ชวนให้หยุดมองรูปแบบบางอย่างในตัวเอง เลขศาสตร์.com จึงเรียบเรียงความหมายจากคู่เลขให้เป็นถ้อยคำที่พาคุณค่อย ๆ อ่านใจตัวเองไปพร้อมกับอ่านตัวเลข</p></div>
        <div className="method-steps">
          <div className="method-step"><span>01</span><div><h3>เว้นสามตัวแรก</h3><p>เราวางสามตัวแรกไว้เป็นเพียงทางผ่าน แล้วเปิดพื้นที่ให้เลขคู่ด้านหลังได้เล่าเรื่องของมันอย่างเต็มเสียง</p></div></div>
          <div className="method-step"><span>02</span><div><h3>อ่านต่อเนื่องหกคู่</h3><p>ระบบจะมองความหมายของตัวเลขที่เรียงต่อกันเป็นคู่ ตั้งแต่หลักที่ 4 จนถึงหลักสุดท้าย เพื่อให้เห็นจังหวะพลังที่เชื่อมโยงกัน</p></div></div>
          <div className="method-step"><span>03</span><div><h3>สรุปเป็นภาพรวม</h3><p>รวมธีมที่ปรากฏซ้ำ แล้วร้อยเรียงเป็นภาพของพลังเด่น คนที่เหมาะ และจุดที่ควรมีสติในจังหวะนี้ของชีวิต</p></div></div>
        </div>
      </section>

      {analysis ? <ReadingResults analysis={analysis} onReset={reset} /> : (
        <section className="empty-reading"><div className="empty-reading__line" /><BookOpen size={20} /><p>หน้าคำพยากรณ์ยังปิดอยู่<br /><span>เมื่อคุณพร้อม ให้ตัวเลขพาคุณเปิดหน้าแรกของเรื่องเล่า</span></p><div className="empty-reading__line" /></section>
      )}

      <footer className="site-footer"><div className="footer-brand"><img src="/manus-storage/likhitlekha-seal_194682c3.png" alt="" /><span>เลขศาสตร์.com</span></div><p>อ่านเพื่อสะท้อนตัวเอง · ใช้ชีวิตด้วยวิจารณญาณ</p><div className="footer-mantra">ทุกตัวเลขมีจังหวะของมัน · ทุกคำทำนายมีไว้ให้คุณมองเห็นตัวเองชัดขึ้น</div></footer>
    </main>
  );
}
