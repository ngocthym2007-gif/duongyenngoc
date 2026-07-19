import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  FolderTree, Search, Sparkles, Users, Video, ShieldCheck,
  GraduationCap, Mail, ArrowUp, Menu, X, ChevronRight,
  BookOpen, Target, Wrench, Image as ImageIcon, Lightbulb,
  CheckCircle2, TrendingUp, Heart, Code2, Database, Palette, FileText, Download,
} from "lucide-react";
import yenNgocAsset from "@/assets/yen-ngoc.jpg.asset.json";

const AVATAR_URL = yenNgocAsset.url;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Portfolio – Dương Thị Yến Ngọc | Nhập môn CNS & AI" },
      { name: "description", content: "Portfolio kỹ thuật số cá nhân của Dương Thị Yến Ngọc – Hành trình học tập môn Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo, ĐH Kinh tế – ĐHQGHN." },
      { property: "og:title", content: "Portfolio – Dương Thị Yến Ngọc" },
      { property: "og:description", content: "Hành trình học tập môn Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Portfolio,
});

/* ============================================================
   PORTFOLIO – Dương Thị Yến Ngọc
   Môn: Nhập môn Công nghệ số & Ứng dụng Trí tuệ nhân tạo
   Palette: pastel pink + soft blue
   ============================================================ */

const NAV = [
  { id: "home", label: "Trang chủ" },
  { id: "about", label: "Giới thiệu" },
  { id: "overview", label: "Tổng quan" },
  { id: "projects", label: "Dự án" },
  { id: "evidence", label: "Minh chứng" },
  { id: "skills", label: "Kỹ năng" },
  { id: "conclusion", label: "Tổng kết" },
];

function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);

  // Scroll listener + reveal on scroll
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("is-visible");
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="portfolio-root">
      {/* ============ Inline design system ============ */}
      <style>{css}</style>

      {/* ============ NAV ============ */}
      <header className="nav">
        <div className="nav-inner">
          <button className="nav-brand" onClick={() => scrollTo("home")}>
            <span className="brand-dot" /> Yến Ngọc • Portfolio
          </button>
          <nav className="nav-links">
            {NAV.map((n) => (
              <button key={n.id} onClick={() => scrollTo(n.id)}>{n.label}</button>
            ))}
          </nav>
          <button className="nav-toggle" onClick={() => setMenuOpen((v) => !v)} aria-label="Menu">
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        {menuOpen && (
          <div className="nav-mobile">
            {NAV.map((n) => (
              <button key={n.id} onClick={() => scrollTo(n.id)}>{n.label}</button>
            ))}
          </div>
        )}
      </header>

      {/* ============ HERO ============ */}
      <section id="home" className="hero">
        <div className="hero-blob blob-1" />
        <div className="hero-blob blob-2" />
        <div className="hero-blob blob-3" />
        <div className="hero-inner">
          <div className="hero-copy reveal">
            <span className="chip">Nhập môn CNS & AI • 2025–2026</span>
            <h1>Portfolio Kỹ thuật số cá nhân</h1>
            <p className="hero-sub">
              Hành trình học tập môn <strong>Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo</strong>
            </p>
            <p className="hero-desc">
              Không gian trực tuyến lưu trữ, trình bày và tự đánh giá quá trình học tập của em thông qua
              sáu sản phẩm số đã hoàn thành – từ quản lý dữ liệu, tìm kiếm học thuật, viết prompt,
              hợp tác trực tuyến, sáng tạo nội dung với AI đến sử dụng AI có trách nhiệm.
            </p>
            <div className="hero-cta">
              <button className="btn btn-primary" onClick={() => scrollTo("about")}>Giới thiệu <ChevronRight size={16} /></button>
              <button className="btn btn-ghost" onClick={() => scrollTo("projects")}>Dự án học tập</button>
              <button className="btn btn-ghost" onClick={() => scrollTo("evidence")}>Minh chứng</button>
              <button className="btn btn-ghost" onClick={() => scrollTo("conclusion")}>Tổng kết</button>
            </div>
          </div>

          <div className="hero-card reveal">
            <div className="avatar-wrap">
              <div className="avatar avatar-photo">
                <img src={AVATAR_URL} alt="Dương Thị Yến Ngọc" />
              </div>
              <span className="avatar-ring" />
            </div>
            <h3>Dương Thị Yến Ngọc</h3>
            <p className="muted">Sinh viên K25 – Kinh tế Quốc tế</p>
            <div className="hero-tags">
              <span><Code2 size={14}/> Digital skills</span>
              <span><Sparkles size={14}/> AI literacy</span>
              <span><Palette size={14}/> Content creation</span>
            </div>
            <div className="hero-stats">
              <div><b>06</b><span>Nhiệm vụ</span></div>
              <div><b>08</b><span>Kỹ năng</span></div>
              <div><b>100%</b><span>Hoàn thành</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ ABOUT ============ */}
      <section id="about" className="section">
        <SectionHead kicker="About me" title="Giới thiệu bản thân"
          desc="Một chút về em và mục tiêu xây dựng Portfolio này." />
        <div className="about-grid">
          <div className="about-card reveal">
            <div className="about-avatar about-avatar-photo"><img src={AVATAR_URL} alt="Dương Thị Yến Ngọc" /></div>
            <h3>Dương Thị Yến Ngọc</h3>
            <p className="muted">MSV 25051270 • Lớp QH2025E KTQT 11</p>
            <ul className="about-info">
              <li><GraduationCap size={16}/> Ngành: Kinh tế Quốc tế</li>
              <li><BookOpen size={16}/> Khoa: Kinh tế Quốc tế</li>
              <li><Target size={16}/> Trường ĐH Kinh tế – ĐHQGHN</li>
              <li><Mail size={16}/> 25051270@vnu.edu.vn</li>
            </ul>
            <div className="about-goal">
              <h4><Target size={16}/> Mục tiêu học tập</h4>
              <p>
                Thành thạo kỹ năng số cốt lõi, sử dụng AI có trách nhiệm và hiệu quả trong học tập,
                đồng thời rèn luyện tư duy phản biện để ứng dụng công nghệ vào ngành Kinh tế Quốc tế.
              </p>
            </div>
          </div>


          <div className="about-right">
            <div className="glass-card reveal">
              <h4>Sở thích cá nhân</h4>
              <div className="interest-list">
                {[
                  ["Học công nghệ số", <Code2 size={18}/>],
                  ["Khám phá AI", <Sparkles size={18}/>],
                  ["Sáng tạo nội dung", <Palette size={18}/>],
                  ["Quản lý dữ liệu", <Database size={18}/>],
                  ["Làm việc nhóm", <Users size={18}/>],
                  ["Đọc & phản biện", <BookOpen size={18}/>],
                ].map(([t, ic], i) => (
                  <div key={i} className="interest">
                    <span className="interest-ic">{ic as any}</span>
                    <span>{t as any}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card reveal">
              <h4>Mục tiêu của Portfolio</h4>
              <ul className="goal-list">
                <li><CheckCircle2 size={16}/> Hệ thống hóa toàn bộ các bài tập cuối kỳ của môn học.</li>
                <li><CheckCircle2 size={16}/> Chứng minh năng lực sử dụng công cụ số và AI trong học tập.</li>
                <li><CheckCircle2 size={16}/> Lưu trữ sản phẩm cá nhân để dễ truy cập, chia sẻ, phát triển sau này.</li>
                <li><CheckCircle2 size={16}/> Rèn luyện kỹ năng trình bày, phân tích, phản biện và tự đánh giá.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ============ OVERVIEW / TIMELINE ============ */}
      <section id="overview" className="section section-alt">
        <SectionHead kicker="Project overview" title="Tổng quan hành trình học tập"
          desc="Sáu nhiệm vụ cốt lõi, được triển khai theo trình tự từ nền tảng đến nâng cao." />
        <div className="timeline">
          {TASKS.map((t, i) => (
            <div key={t.id} className={`tl-item ${i % 2 ? "right" : "left"} reveal`}>
              <div className="tl-dot"><t.icon size={18}/></div>
              <div className="tl-card">
                <span className="tl-num">Nhiệm vụ {i + 1}</span>
                <h4>{t.title}</h4>
                <p>{t.short}</p>
                <div className="progress"><span style={{ width: "100%" }} /></div>
                <button className="link" onClick={() => scrollTo(`p${i + 1}`)}>Xem chi tiết <ChevronRight size={14}/></button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============ PROJECTS ============ */}
      <section id="projects" className="section">
        <SectionHead kicker="Projects" title="Sáu dự án học tập"
          desc="Mỗi dự án đều có mục tiêu, quá trình, công cụ, minh chứng, phân tích và bài học rút ra." />
        <div className="projects">
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.id} p={p} index={i + 1} />
          ))}
        </div>
      </section>

      {/* ============ EVIDENCE ============ */}
      <section id="evidence" className="section section-alt">
        <SectionHead kicker="Evidence gallery" title="Thư viện minh chứng"
          desc="Tổng hợp minh chứng trực quan cho các nhiệm vụ – có thể thay ảnh placeholder bằng minh chứng thật." />
        <div className="gallery">
          {EVIDENCE.map((e, i) => (
            <div key={i} className="ev-card reveal">
              <a className="ev-img ev-img-photo" href={e.file} target="_blank" rel="noreferrer">
                <img src={EVIDENCE_IMAGES[i][0]} alt={e.title} loading="lazy" />
              </a>
              <div className="ev-body">
                <h4>{e.title}</h4>
                <p>{e.desc}</p>
                <a className="link" href={e.file} target="_blank" rel="noreferrer">Mở file PDF <ChevronRight size={14}/></a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============ SKILLS ============ */}
      <section id="skills" className="section">
        <SectionHead kicker="Skills" title="Bảng kỹ năng đạt được"
          desc="Các năng lực số đã hình thành và mức độ vận dụng vào thực tế học tập." />
        <div className="skills">
          {SKILLS.map((s, i) => (
            <div key={i} className="skill-card reveal">
              <div className="skill-head">
                <span className="skill-ic"><s.icon size={20}/></span>
                <h4>{s.name}</h4>
              </div>
              <p className="muted">{s.desc}</p>
              <div className="progress"><span style={{ width: `${s.level}%` }} /></div>
              <div className="skill-foot">
                <span className="tag">Ứng dụng: {s.use}</span>
                <b>{s.level}%</b>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============ CONCLUSION ============ */}
      <section id="conclusion" className="section section-alt">
        <SectionHead kicker="Conclusion" title="Tổng kết & tự đánh giá"
          desc="Nhìn lại hành trình, những gì đã học và định hướng áp dụng trong tương lai." />
        <div className="conclusion">
          <div className="glass-card reveal">
            <h4><Heart size={18}/> Trải nghiệm cá nhân</h4>
            <p>
              Thông qua quá trình xây dựng Portfolio kỹ thuật số cá nhân, em không chỉ lưu trữ các sản phẩm học tập
              mà còn nhìn lại toàn bộ quá trình rèn luyện kỹ năng công nghệ số, tư duy phản biện và khả năng sử dụng
              AI có trách nhiệm. Portfolio giúp em hiểu rằng trong môi trường học tập hiện đại, công nghệ không chỉ
              là công cụ hỗ trợ mà còn là phương tiện để người học thể hiện năng lực, sự sáng tạo và thái độ học tập
              nghiêm túc. Những kỹ năng như quản lý dữ liệu, tìm kiếm học thuật, viết prompt, làm việc nhóm trực tuyến
              và đánh giá đạo đức AI sẽ tiếp tục có giá trị trong học tập, nghiên cứu và công việc tương lai.
            </p>
          </div>

          <div className="two-col">
            <div className="glass-card reveal">
              <h4><TrendingUp size={18}/> Kiến thức & kỹ năng tâm đắc</h4>
              <ul className="dot-list">
                <li>Tư duy hệ thống khi tổ chức dữ liệu số cá nhân.</li>
                <li>Chiến lược tìm kiếm học thuật bằng toán tử nâng cao.</li>
                <li>Prompt Engineering: đặt câu hỏi tốt để nhận câu trả lời tốt.</li>
                <li>Quản trị nhóm minh bạch bằng công cụ hợp tác trực tuyến.</li>
                <li>Sáng tạo nội dung số kết hợp giữa AI và tư duy cá nhân.</li>
                <li>Bộ nguyên tắc sử dụng AI có trách nhiệm.</li>
              </ul>
            </div>
            <div className="glass-card reveal">
              <h4><Lightbulb size={18}/> Khó khăn & cách khắc phục</h4>
              <table className="cmp-table">
                <thead><tr><th>Khó khăn</th><th>Cách khắc phục</th></tr></thead>
                <tbody>
                  <tr><td>Sắp xếp nội dung khoa học</td><td>Lập dàn ý & sơ đồ trước khi triển khai.</td></tr>
                  <tr><td>Đánh giá độ tin cậy nguồn</td><td>Kiểm chứng chéo từ ít nhất 2–3 nguồn.</td></tr>
                  <tr><td>Viết prompt rõ ràng</td><td>So sánh nhiều phiên bản, tinh chỉnh vai trò & định dạng.</td></tr>
                  <tr><td>Cân bằng AI & tư duy cá nhân</td><td>Luôn chỉnh sửa, cá nhân hóa và chịu trách nhiệm sản phẩm.</td></tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="glass-card reveal">
            <h4><Target size={18}/> Định hướng áp dụng trong tương lai</h4>
            <div className="future-grid">
              <div><b>Học tập</b><p>Tiếp tục dùng Portfolio để lưu trữ và phản chiếu quá trình học của bản thân.</p></div>
              <div><b>Nghiên cứu</b><p>Ứng dụng kỹ năng tìm kiếm học thuật & đánh giá nguồn vào các môn chuyên ngành.</p></div>
              <div><b>Công việc</b><p>Sử dụng AI như trợ lý làm việc – có kiểm chứng, có đạo đức, có trách nhiệm.</p></div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ FOOTER ============ */}
      <footer className="footer">
        <div className="footer-inner">
          <div>
            <h3 className="footer-brand">Yến Ngọc • Portfolio</h3>
            <p>Portfolio kỹ thuật số cá nhân</p>
          </div>
          <div>
            <b>Sinh viên</b>
            <p>Dương Thị Yến Ngọc – MSV 25051270</p>
            <p>Lớp QH2025E KTQT 11 – Khoa Kinh tế Quốc tế</p>
            <p>Trường ĐH Kinh tế – ĐHQGHN</p>
          </div>
          <div>
            <b>Môn học</b>
            <p>Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo</p>
            <p>Năm học 2025–2026</p>
            <p><Mail size={14} style={{ verticalAlign: "-2px" }}/> 25051270@vnu.edu.vn</p>
          </div>
        </div>
        <p className="footer-note">
          Portfolio được xây dựng nhằm phục vụ mục đích học tập và tự đánh giá năng lực số.
        </p>
      </footer>

      {/* ============ BACK TO TOP ============ */}
      {showTop && (
        <button className="to-top" onClick={() => scrollTo("home")} aria-label="Về đầu trang">
          <ArrowUp size={20} />
        </button>
      )}
    </div>
  );
}

/* ============= Sub-components ============= */

function SectionHead({ kicker, title, desc }: { kicker: string; title: string; desc: string }) {
  return (
    <div className="sec-head reveal">
      <span className="kicker">{kicker}</span>
      <h2>{title}</h2>
      <p>{desc}</p>
    </div>
  );
}

function ProjectCard({ p, index }: { p: Project; index: number }) {
  return (
    <article id={`p${index}`} className="proj reveal">
      <header className="proj-head">
        <div className="proj-ic"><p.icon size={22}/></div>
        <div>
          <span className="proj-num">Bài tập {index}</span>
          <h3>{p.title}</h3>
        </div>
        <div className="proj-tags">
          {p.tags.map((t) => <span key={t} className="tag">{t}</span>)}
        </div>
      </header>

      <div className="proj-grid">
        <Block icon={<Target size={16}/>} title="Mục tiêu">{p.goal}</Block>
        <Block icon={<Wrench size={16}/>} title="Công cụ sử dụng">{p.tools}</Block>
        <Block icon={<BookOpen size={16}/>} title="Quá trình thực hiện">
          <ol className="ol">{p.process.map((x, i) => <li key={i}>{x}</li>)}</ol>
        </Block>
        <div className="block block-wide">
          <div className="block-title"><FileText size={16}/> Sản phẩm / minh chứng</div>
          <div className="block-body">
            <div className="ph pdf-ph">
              <FileText size={28}/>
              <span>{p.evidence}</span>
              <a className="pdf-btn" href={EVIDENCE_FILES[index - 1]} target="_blank" rel="noreferrer">
                <Download size={14}/> Mở PDF Bài {index}
              </a>
            </div>
            <div className="ev-shots">
              {EVIDENCE_IMAGES[index - 1].map((src, i) => (
                <a key={i} href={src} target="_blank" rel="noreferrer" className="ev-shot">
                  <img src={src} alt={`Minh chứng Bài ${index} - trang ${i + 1}`} loading="lazy" />
                  <span className="ev-shot-cap">Trang {i + 1}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

      </div>

      {p.custom && <div className="proj-custom">{p.custom}</div>}

      <div className="proj-grid two">
        <Block icon={<Lightbulb size={16}/>} title="Phân tích kết quả">
          <ul className="dot-list">{p.analysis.map((x, i) => <li key={i}>{x}</li>)}</ul>
        </Block>
        <Block icon={<CheckCircle2 size={16}/>} title="Bài học rút ra">
          <ul className="dot-list">{p.lesson.map((x, i) => <li key={i}>{x}</li>)}</ul>
        </Block>
      </div>

      <div className="progress"><span style={{ width: "100%" }}/></div>
    </article>
  );
}

function Block({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div className="block">
      <div className="block-title">{icon}<span>{title}</span></div>
      <div className="block-body">{children}</div>
    </div>
  );
}

/* ============= Data ============= */

const TASKS = [
  { id: 1, title: "Quản lý tệp và thư mục", short: "Xây dựng hệ thống lưu trữ khoa học và quy tắc đặt tên nhất quán.", icon: FolderTree },
  { id: 2, title: "Tìm kiếm và đánh giá thông tin học thuật", short: "Sử dụng toán tử tìm kiếm nâng cao và đánh giá độ tin cậy của nguồn.", icon: Search },
  { id: 3, title: "Viết Prompt hiệu quả", short: "So sánh prompt ban đầu và prompt cải tiến để khai thác AI đúng cách.", icon: Sparkles },
  { id: 4, title: "Hợp tác trực tuyến", short: "Quản lý dự án nhóm bằng công cụ số minh bạch và có trách nhiệm.", icon: Users },
  { id: 5, title: "Sáng tạo nội dung với AI", short: "Quy trình sản xuất sản phẩm số kết hợp AI với biên tập cá nhân.", icon: Video },
  { id: 6, title: "Sử dụng AI có trách nhiệm", short: "Bộ nguyên tắc cá nhân & phân tích đạo đức AI trong học thuật.", icon: ShieldCheck },
];

type Project = {
  id: number; title: string; icon: any; tags: string[];
  goal: string; tools: string; process: string[]; evidence: string;
  analysis: string[]; lesson: string[]; custom?: React.ReactNode;
};

const PROJECTS: Project[] = [
  {
    id: 1, icon: FolderTree,
    title: "Bài tập 1 – Thao tác cơ bản với tệp tin và thư mục",
    tags: ["Quản lý dữ liệu", "Kỹ năng nền", "Digital citizen"],
    goal: "Biết tạo thư mục, lưu trữ tài liệu khoa học, đặt tên tệp nhất quán và quản lý dữ liệu học tập lâu dài.",
    tools: "File Explorer / Finder, Google Drive, OneDrive.",
    process: [
      "Tạo thư mục chính cho môn học Nhập môn CNS & AI.",
      "Chia thư mục con: Bài tập, Tài liệu tham khảo, Hình ảnh minh chứng, Sản phẩm cuối kỳ.",
      "Đặt tên file theo quy tắc: STT_TenBaiTap_NgayThucHien_PhienBan.",
      "Sao lưu định kỳ lên Google Drive để tránh mất mát dữ liệu.",
    ],
    evidence: "Ảnh chụp màn hình cấu trúc thư mục & quy tắc đặt tên.",
    custom: (
      <div className="glass-card soft">
        <h5>Ví dụ quy tắc đặt tên sáng tạo</h5>
        <code className="code">NMCNS_Bai01_QuanLyTep_2026_v1.pdf</code>
        <code className="code">MonHoc_Chuong_BaiTap_Ngay_PhienBan.docx</code>
        <p className="muted">Giúp tìm kiếm nhanh, phân biệt phiên bản, hỗ trợ chia sẻ và tránh nhầm lẫn khi làm việc lâu dài.</p>

        <h5 style={{ marginTop: 16 }}>Điểm nhấn báo cáo Bài 1</h5>
        <ol className="ol num">
          <li><b>Mở File Explorer</b>: <code className="code">Windows + E</code>, truy cập <i>This PC</i> → ổ D/E hoặc thư mục <i>Documents</i>.</li>
          <li><b>Tạo thư mục chính</b>: chuột phải → <i>New → Folder</i>, đặt tên <code className="code">ThucHanh_DuongThiYenNgoc</code>.</li>
          <li><b>Tạo & đổi tên tệp</b>: <i>New → Text Document</i> tạo <code className="code">GhiChu.txt</code>, sau đó Rename thành <code className="code">GhiChuQuanTrong.txt</code>.</li>
          <li><b>Sao chép & di chuyển</b>: dùng <code className="code">Ctrl+C / Ctrl+V</code> để copy sang thư mục con <i>TaiLieu</i>; <code className="code">Ctrl+X / Ctrl+V</code> để cut – phân biệt rõ hai thao tác.</li>
          <li><b>Xóa – Xóa vĩnh viễn – Khôi phục</b>: <i>Delete</i> đưa vào Recycle Bin; <code className="code">Shift + Delete</code> xóa vĩnh viễn; <i>Restore</i> từ Recycle Bin khi cần lấy lại.</li>
          <li><b>Tổ chức phân tầng</b>: thư mục con <i>TaiLieu</i>, phân loại theo bài tập, hình minh chứng, sản phẩm cuối kỳ.</li>
        </ol>
      </div>
    ),
    analysis: [
      "Thao tác chuẩn với File Explorer (tạo, đổi tên, copy, cut, delete, restore) là kỹ năng gốc của công dân số.",
      "Cấu trúc thư mục phân tầng theo môn – bài – phiên bản giúp dữ liệu dễ tìm, tránh thất lạc và thuận tiện khi nộp bài.",
      "Quy tắc đặt tên nhất quán giúp phân biệt phiên bản cũ – mới, hỗ trợ cộng tác lâu dài.",
      "Kết hợp lưu cục bộ với sao lưu đám mây (Google Drive) giảm rủi ro mất dữ liệu khi hỏng thiết bị.",
    ],
    lesson: [
      "Quản lý dữ liệu khoa học là kỹ năng nền tảng của công dân số.",
      "Hiểu rõ Recycle Bin vs. Shift+Delete giúp tránh mất dữ liệu ngoài ý muốn.",
      "Một cấu trúc thư mục tốt tiết kiệm thời gian và tăng hiệu quả học tập dài hạn.",
    ],
  },
  {
    id: 2, icon: Search,
    title: "Bài tập 2 – Tìm kiếm và đánh giá thông tin học thuật",
    tags: ["Search operators", "Đánh giá nguồn", "Tư duy phản biện"],
    goal: "Sử dụng toán tử tìm kiếm nâng cao và khung CRAAP để đánh giá độ tin cậy nguồn học thuật.",
    tools: "Google Scholar, Scopus/ISI, hệ thống VNU/UEB, McKinsey, PwC, Statista, Tạp chí Ngân hàng.",
    process: [
      "Chọn chủ đề liên ngành: “Tác động của AI đến hành vi người tiêu dùng trong Tài chính – Ngân hàng tại Việt Nam”.",
      "Giới hạn phạm vi 2021–2026, ưu tiên thị trường mới nổi để tăng tính thực tiễn.",
      "Thu thập 11 nguồn: bài báo Scopus/ISI, tạp chí UEB, sách chuyên khảo, báo cáo McKinsey/PwC, Statista.",
      "Áp dụng khung CRAAP (Currency, Relevance, Authority, Accuracy, Purpose) để sàng lọc.",
      "Cross-check số liệu giữa nghiên cứu định lượng và báo cáo doanh nghiệp trước khi trích dẫn.",
    ],
    evidence: "Bảng 11 nguồn tham khảo, bảng đánh giá theo CRAAP, danh mục tài liệu chuẩn học thuật.",
    custom: (
      <div className="glass-card soft">
        <h5>Chủ đề nghiên cứu đã chọn</h5>
        <p className="muted">
          <b>“Tác động của Trí tuệ nhân tạo (AI) đến hành vi người tiêu dùng trong lĩnh vực Tài chính – Ngân hàng tại Việt Nam.”</b>
          {" "}– chủ đề liên ngành Kinh tế × Công nghệ, phạm vi 2021–2026, thị trường Việt Nam.
        </p>

        <h5 style={{ marginTop: 16 }}>Toán tử tìm kiếm đã sử dụng</h5>
        <div className="op-list">
          {[
            ["site:", "site:edu.vn AI ngân hàng Việt Nam"],
            ["filetype:", "filetype:pdf AI consumer banking"],
            ["intitle:", "intitle:\"AI-driven banking\""],
            ["\"…\"", "\"hành vi người tiêu dùng\" AI"],
            ["OR", "ChatGPT OR Gemini fintech"],
            ["-", "AI ngân hàng -quảng cáo"],
            ["after:", "AI banking after:2023"],
          ].map(([op, ex]) => (
            <div key={op} className="op"><b>{op}</b><span>{ex}</span></div>
          ))}
        </div>

        <h5 style={{ marginTop: 16 }}>Đánh giá nguồn theo khung CRAAP</h5>
        <ul className="ul-bullet">
          <li><b>Currency (Thời sự):</b> 90% tài liệu xuất bản 2023–2026; dùng số liệu Statista 2025 để đảm bảo tính cập nhật.</li>
          <li><b>Relevance (Liên quan):</b> 11 nguồn chọn lọc bám giao thoa AI × Tài chính × Marketing, tránh loãng sang lập trình thuần túy.</li>
          <li><b>Authority (Thẩm quyền):</b> Bài Scopus/ISI + tạp chí UEB đảm bảo giá trị khoa học; McKinsey, PwC bổ sung góc nhìn chiến lược.</li>
          <li><b>Accuracy (Chính xác):</b> Cross-check số liệu giữa PwC và nghiên cứu của Nguyễn V. A. (2025).</li>
          <li><b>Purpose (Mục đích):</b> Kết hợp tri thức nền học thuật + dự báo thị trường của doanh nghiệp → đa chiều.</li>
        </ul>

        <h5 style={{ marginTop: 16 }}>Bảng tổng hợp & xếp hạng nguồn</h5>
        <div className="table-wrap">
          <table className="cmp-table">
            <thead><tr><th>Loại nguồn</th><th>Ví dụ</th><th>Ưu điểm</th><th>Hạn chế</th></tr></thead>
            <tbody>
              <tr><td>Học thuật (Scopus/ISI)</td><td>Journal of Economic Studies</td><td>Bình duyệt khắt khe, tin cậy tuyệt đối</td><td>Ngôn ngữ chuyên sâu khó tiếp cận</td></tr>
              <tr><td>Sách chuyên khảo</td><td>Kotler – Marketing 5.0; Đào V. H. – Fintech</td><td>Tính hệ thống cao, kiến thức nền</td><td>Có thể chậm so với tốc độ AI</td></tr>
              <tr><td>Báo cáo tổ chức</td><td>McKinsey 2024, PwC Vietnam 2023</td><td>Sát thực tế thị trường, dữ liệu diện rộng</td><td>Thiên về dự báo, thiếu chi tiết kỹ thuật</td></tr>
              <tr><td>Nguồn mở uy tín</td><td>Tạp chí Ngân hàng, Statista</td><td>Cập nhật rất nhanh</td><td>Thiếu nghiên cứu thực nghiệm sâu</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    ),
    analysis: [
      "Chủ đề liên ngành AI × Tài chính – Ngân hàng đòi hỏi kết hợp cả lý thuyết hành vi và biến số công nghệ.",
      "Khung CRAAP giúp sàng lọc 11 nguồn từ Scopus, UEB, McKinsey, PwC, Statista một cách hệ thống.",
      "Đối chiếu chéo giữa báo cáo doanh nghiệp và bài báo bình duyệt làm tăng độ chính xác của dữ liệu.",
      "Trích dẫn chuẩn (Harvard) cho cả sách, tạp chí, báo cáo và tài liệu bổ sung → chuyên nghiệp học thuật.",
    ],
    lesson: [
      "Nguồn tin cậy đến từ kết hợp: học thuật bình duyệt + báo cáo tổ chức uy tín + dữ liệu thống kê mới.",
      "Chiến lược tìm kiếm quan trọng hơn số lượng từ khóa: cần phạm vi, khung đánh giá và cross-check.",
      "Không phụ thuộc một nguồn duy nhất; luôn đối chiếu ≥ 2 nguồn để phản biện.",
    ],
  },
  {
    id: 3, icon: Sparkles,
    title: "Bài tập 3 – Viết Prompt hiệu quả cho các tác vụ học tập",
    tags: ["Prompt Engineering", "So sánh", "Tư duy hệ thống"],
    goal: "Thiết kế 3 cấp prompt (Cơ bản – Cải tiến – Nâng cao) cho các tác vụ học tập điển hình.",
    tools: "ChatGPT, Gemini, Claude.",
    process: [
      "Chọn 3 tác vụ học tập điển hình: tóm tắt tài liệu học thuật, giải thích khái niệm phức tạp, tạo bộ câu hỏi ôn tập.",
      "Viết Prompt Cơ bản – Cải tiến – Nâng cao cho mỗi tác vụ.",
      "Chạy thử trên ChatGPT, ghi lại phản hồi và so sánh chất lượng.",
      "Rút ra bộ nguyên tắc: Đủ – Thử sai – Sử dụng ví dụ; và công thức Role – Context – Task – Format – Criteria.",
    ],
    evidence: "Ảnh phản hồi ChatGPT cho 3 cấp prompt, bảng so sánh chất lượng.",
    custom: (
      <div className="glass-card soft">
        <h5>Ba tác vụ học tập được thử nghiệm</h5>
        <ol className="ol num">
          <li><b>Tóm tắt tài liệu học thuật</b> – xử lý khối lượng kiến thức lớn, nắm luận điểm chính.</li>
          <li><b>Giải thích khái niệm phức tạp</b> (ví dụ: <i>lạm phát</i>) – chuyển định nghĩa khô khan thành ví dụ dễ hiểu.</li>
          <li><b>Tạo bộ câu hỏi ôn tập</b> – tự kiểm tra kiến thức trước kỳ thi.</li>
        </ol>

        <h5 style={{ marginTop: 16 }}>Ba cấp prompt cho tác vụ tóm tắt</h5>
        <div className="prompt-stack">
          <div className="prompt-box"><span className="prompt-tag warn">Cơ bản</span><p>“Tóm tắt văn bản sau giúp tôi: [dán nội dung].”</p></div>
          <div className="prompt-box"><span className="prompt-tag">Cải tiến</span><p>“Tóm tắt văn bản dưới đây trong ~200 chữ. Tập trung <b>phương pháp nghiên cứu</b> và <b>kết quả chính</b>. Trình bày dạng đầu dòng.”</p></div>
          <div className="prompt-box"><span className="prompt-tag good">Nâng cao</span><p>“Bạn là chuyên gia tóm tắt tài liệu khoa học. Đọc văn bản và lập bảng gồm: 1) Mục tiêu, 2) Phương pháp, 3) Phát hiện chính, 4) Hạn chế. Sau đó nhận xét tính ứng dụng của nghiên cứu.”</p></div>
        </div>

        <h5 style={{ marginTop: 16 }}>Bảng so sánh chất lượng 3 cấp prompt</h5>
        <div className="table-wrap">
          <table className="cmp-table">
            <thead><tr><th>Loại prompt</th><th>Độ rõ ràng</th><th>Cấu trúc câu trả lời</th><th>Mức độ hữu ích</th></tr></thead>
            <tbody>
              <tr><td>Cơ bản</td><td>Thấp</td><td>Thiếu cấu trúc</td><td>Trung bình</td></tr>
              <tr><td>Cải tiến</td><td>Khá rõ</td><td>Có cấu trúc</td><td>Khá hữu ích</td></tr>
              <tr><td>Nâng cao</td><td>Rất rõ ràng</td><td>Cấu trúc tốt</td><td>Rất hữu ích</td></tr>
            </tbody>
          </table>
        </div>

        <h5 style={{ marginTop: 16 }}>Nguyên tắc viết prompt hiệu quả</h5>
        <ul className="ul-bullet">
          <li><b>Đủ:</b> cung cấp đủ thông tin đầu vào, đối tượng mục tiêu và định dạng mong muốn.</li>
          <li><b>Thử sai:</b> nếu lần 1 chưa tốt, bổ sung ràng buộc thay vì viết lại từ đầu.</li>
          <li><b>Sử dụng ví dụ:</b> đưa 1–2 mẫu đầu ra để AI bắt chước đúng phong cách cần.</li>
          <li><b>Chuỗi tư duy (CoT):</b> yêu cầu AI “suy nghĩ từng bước” để giảm sai sót logic.</li>
        </ul>
      </div>
    ),
    analysis: [
      "Prompt càng chi tiết, phản hồi AI càng có tổ chức và hữu ích – Prompt Nâng cao vượt trội nhờ đóng vai + chuỗi tư duy.",
      "Cung cấp vai trò giúp AI giới hạn phạm vi kiến thức và phong cách ngôn ngữ phù hợp.",
      "Yêu cầu định dạng đầu ra giúp tiết kiệm thời gian biên tập và dễ đánh giá kết quả.",
      "Kỹ thuật đóng vai + dẫn dắt tư duy giúp cá nhân hóa nội dung theo nhu cầu học thuật cụ thể.",
    ],
    lesson: [
      "Muốn AI trả lời tốt, phải đặt câu hỏi tốt – đầu tư vào prompt tiết kiệm gấp nhiều lần thời gian biên tập.",
      "Công thức cá nhân: Vai trò – Bối cảnh – Nhiệm vụ – Định dạng – Tiêu chí đánh giá.",
    ],
  },
  {
    id: 4, icon: Users,
    title: "Bài tập 4 – Sử dụng công cụ hợp tác trực tuyến cho dự án nhóm",
    tags: ["Teamwork", "Project management", "Trách nhiệm"],
    goal: "Ứng dụng bộ công cụ Google Workspace & Microsoft Teams để soạn thảo, lưu trữ và giao tiếp nhóm.",
    tools: "Google Docs, Google Drive, Google Meet, Google Calendar, Microsoft Teams.",
    process: [
      "Google Docs: khởi tạo khung nội dung bằng hệ thống Heading, cùng soạn thảo trực tiếp trong buổi họp.",
      "Google Drive: đề xuất & sắp xếp lại cây thư mục nhóm, ghi chú phiên bản cho file thiết kế/ảnh.",
      "Google Meet + Calendar: lên lịch họp định kỳ, ghi âm (Record) để lưu trữ tri thức của cuộc họp.",
      "Microsoft Teams: giao việc trong khung chat để nhắc hạn cho bản thân và đồng đội.",
      "Chuyển sang chế độ Suggesting khi chỉnh sửa nội dung quan trọng để tránh ghi đè.",
    ],
    evidence: "Ảnh chụp Google Docs cộng tác, cấu trúc Drive, lịch Meet & bảng công việc trên Teams.",
    custom: (
      <div className="glass-card soft">
        <h5>3 nhóm công cụ đã sử dụng</h5>
        <div className="table-wrap">
          <table className="cmp-table">
            <thead><tr><th>Nhóm công cụ</th><th>Tác vụ cá nhân</th><th>Hiệu quả</th></tr></thead>
            <tbody>
              <tr><td>Google Docs (soạn thảo)</td><td>Xây khung Heading, cùng viết nội dung, hoàn thiện số liệu & luận cứ</td><td>Xoá bỏ V1/V2/Final, luôn làm việc trên bản mới nhất; chỉnh trên điện thoại khi di chuyển</td></tr>
              <tr><td>Google Drive (lưu trữ)</td><td>Thiết lập cây thư mục, quản lý phiên bản file thiết kế</td><td>Rèn tư duy hệ thống, an toàn dữ liệu nhờ tự động lưu & thùng rác</td></tr>
              <tr><td>Meet + Teams (giao tiếp)</td><td>Lên lịch qua Calendar, giao việc trong chat Teams, ghi âm cuộc họp</td><td>Tập trung cao độ, lưu trữ tri thức của các quyết định nhóm</td></tr>
            </tbody>
          </table>
        </div>

        <h5 style={{ marginTop: 16 }}>Thách thức & cách giải quyết</h5>
        <ul className="ul-bullet">
          <li><b>Xung đột & quá tải thông tin:</b> nhiều người sửa cùng lúc → dùng chế độ <i>Suggesting</i> thay <i>Editing</i>; tách kênh công việc – cá nhân.</li>
          <li><b>Chênh lệch kỹ năng công cụ:</b> hướng dẫn nhanh cách đặt tên file, tạo kênh, dùng tính năng nâng cao của Teams.</li>
          <li><b>Rào cản gắn kết trực tuyến:</b> tận dụng Reactions, kênh “Social” để tăng tương tác và giảm áp lực.</li>
        </ul>

        <h5 style={{ marginTop: 16 }}>Bảng phân công công việc (mẫu Kanban)</h5>
        <div className="table-wrap">
          <table className="cmp-table">
            <thead><tr><th>Thành viên</th><th>Nhiệm vụ</th><th>Hạn</th><th>Trạng thái</th></tr></thead>
            <tbody>
              <tr><td>Yến Ngọc</td><td>Tổng hợp nội dung & thiết kế Portfolio</td><td>15/12</td><td><span className="badge done">Hoàn thành</span></td></tr>
              <tr><td>Thành viên B</td><td>Thu thập minh chứng & ảnh</td><td>12/12</td><td><span className="badge doing">Đang làm</span></td></tr>
              <tr><td>Thành viên C</td><td>Kiểm tra nội dung & phản biện</td><td>16/12</td><td><span className="badge todo">Chưa làm</span></td></tr>
              <tr><td>Thành viên D</td><td>Thuyết trình & Q&A</td><td>18/12</td><td><span className="badge review">Cần chỉnh sửa</span></td></tr>
            </tbody>
          </table>
        </div>
      </div>
    ),
    analysis: [
      "Docs + Drive + Meet/Teams tạo thành hệ sinh thái khép kín cho soạn thảo, lưu trữ, giao tiếp.",
      "Chế độ Suggesting và ghi âm cuộc họp là hai kỹ thuật nhỏ nhưng giải quyết ~80% xung đột và thất lạc thông tin.",
      "Quản lý file có hệ thống giúp rèn tư duy sắp xếp công việc – nền tảng cho các dự án lớn hơn.",
      "Duy trì kết nối cảm xúc (Reactions, kênh Social) là yếu tố ngầm nhưng quan trọng của cộng tác trực tuyến.",
    ],
    lesson: [
      "Công cụ chỉ hiệu quả khi có quy ước sử dụng thống nhất (đặt tên file, chế độ chỉnh sửa, kênh giao tiếp).",
      "Trách nhiệm cá nhân + minh bạch tiến độ = sức khỏe của một nhóm học tập trực tuyến.",
    ],
  },
  {
    id: 5, icon: Video,
    title: "Bài tập 5 – Sử dụng AI tạo sinh để hỗ trợ sáng tạo nội dung",
    tags: ["AI content", "Infographic", "Human-in-the-loop"],
    goal: "Kết hợp nhiều công cụ AI (Gemini + ChatGPT + Canva Magic Design) để sản xuất infographic giáo dục.",
    tools: "Google Gemini, ChatGPT, Canva Magic Design.",
    process: [
      "Đặt cùng một prompt cho Gemini & ChatGPT: “Liệt kê 4 lợi ích cốt lõi của AI trong giáo dục, viết ngắn gọn cho infographic.”",
      "So sánh 2 đầu ra, hợp nhất ý mạnh: cá nhân hóa, tự động chấm điểm, tiếp cận 24/7, phân tích dữ liệu học tập.",
      "Dùng Canva Magic Design tạo bản thảo infographic (bố cục dọc, tông xanh, biểu tượng robot).",
      "Việt hoá & tinh chỉnh font để khắc phục lỗi hiển thị dấu, chuẩn hoá thẩm mỹ.",
      "Lồng ví dụ thực tế (ChatGPT, Gemini) để cá nhân hoá và fact-check số liệu trước khi xuất bản.",
    ],
    evidence: "Ảnh chụp prompt/đầu ra Gemini & ChatGPT, bản thảo Canva và infographic hoàn thiện.",
    custom: (
      <div className="glass-card soft">
        <h5>Chi tiết quy trình sử dụng AI</h5>
        <div className="table-wrap">
          <table className="cmp-table">
            <thead><tr><th>Công cụ AI</th><th>Vai trò</th><th>Kết quả nổi bật</th></tr></thead>
            <tbody>
              <tr><td>Google Gemini</td><td>Khái quát hoá vấn đề, xoá rào cản ngôn ngữ</td><td>Cá nhân hoá lộ trình học, chấm điểm tự động, tiếp cận bình đẳng, phân tích dự báo</td></tr>
              <tr><td>ChatGPT</td><td>Chuyên sâu, phân tích chi tiết</td><td>Cá nhân hoá học tập, tự động đánh giá, hỗ trợ 24/7, phân tích dữ liệu học tập</td></tr>
              <tr><td>Canva Magic Design</td><td>Sinh bố cục sơ thảo</td><td>Bản thiết kế màu xanh, bố cục dọc, biểu tượng robot & không gian số hiện đại</td></tr>
            </tbody>
          </table>
        </div>

        <h5 style={{ marginTop: 16 }}>Phương pháp hiệu chỉnh & tích hợp đầu ra</h5>
        <ul className="ul-bullet">
          <li><b>Hợp nhất nội dung:</b> ghép ưu thế phân tích của ChatGPT với khả năng “hỗ trợ 24/7” của Gemini.</li>
          <li><b>Việt hoá thiết kế:</b> chuyển template Canva sang tiếng Việt, chỉnh font để khắc phục lỗi dấu.</li>
          <li><b>Cá nhân hoá dữ liệu:</b> lồng ví dụ ChatGPT/Gemini vào mô tả cho gần gũi hơn bản gốc do AI khởi tạo.</li>
          <li><b>Đánh giá tương quan:</b> Canva AI tối ưu ~80% thời gian dựng bố cục, phần thẩm mỹ vẫn cần con người tinh chỉnh.</li>
        </ul>

        <h5 style={{ marginTop: 16 }}>Vai trò AI vs. con người</h5>
        <div className="table-wrap">
          <table className="cmp-table">
            <thead><tr><th>Bước</th><th>AI (“Trợ lý thực tập”)</th><th>Con người (“Tổng biên tập”)</th></tr></thead>
            <tbody>
              <tr><td>Ý tưởng</td><td>Gợi ý hướng triển khai</td><td>Chọn góc nhìn & thông điệp cuối</td></tr>
              <tr><td>Nội dung</td><td>Viết bản nháp, tóm tắt</td><td>Fact-check, biên tập giọng văn</td></tr>
              <tr><td>Thiết kế</td><td>Sinh bố cục, gợi ý phối màu</td><td>Chuẩn hoá thẩm mỹ, sửa lỗi font</td></tr>
              <tr><td>Xuất bản</td><td>Đề xuất hiệu ứng</td><td>Quyết định cuối, ghi chú “có sử dụng AI”</td></tr>
            </tbody>
          </table>
        </div>

        <h5 style={{ marginTop: 16 }}>Vấn đề đạo đức & trách nhiệm</h5>
        <ul className="ul-bullet">
          <li><b>Tính xác thực:</b> luôn fact-check độc lập số liệu AI đưa ra để ngăn tin sai lệch.</li>
          <li><b>Sở hữu trí tuệ:</b> minh bạch mức độ tham gia của AI, tôn trọng bản quyền dữ liệu/hình ảnh nguồn.</li>
          <li><b>Tư duy độc lập:</b> tránh phụ thuộc AI để bảo tồn giá trị rèn luyện trí tuệ tự thân.</li>
        </ul>
      </div>
    ),
    analysis: [
      "AI có ưu điểm: tốc độ xử lý dữ liệu vượt trội, gợi ý phối màu/bố cục sáng tạo, tóm tắt nhanh phục vụ infographic.",
      "Hạn chế: nội dung dễ rập khuôn, thiếu sắc thái cảm xúc; công cụ thiết kế còn lỗi font & ký tự trong ảnh.",
      "Vai trò con người dịch chuyển sang “Tổng biên tập” – ra quyết định cuối và truyền “linh hồn” cho sản phẩm.",
      "Kết hợp nhiều AI + biên tập con người cho kết quả tốt hơn dùng đơn lẻ một công cụ.",
    ],
    lesson: [
      "AI là công cụ hỗ trợ sáng tạo, không thay thế tư duy cá nhân – luôn phải fact-check & minh bạch.",
      "Sản phẩm truyền thông chất lượng = tốc độ AI + gu thẩm mỹ và trách nhiệm của con người.",
    ],
  },
  {
    id: 6, icon: ShieldCheck,
    title: "Bài tập 6 – Sử dụng AI có trách nhiệm trong học tập và nghiên cứu",
    tags: ["AI ethics", "Nguyên tắc cá nhân", "Trách nhiệm số"],
    goal: "Hiểu vấn đề đạo đức khi sử dụng AI và xây dựng bộ nguyên tắc cá nhân.",
    tools: "Tài liệu học thuật, quy định nhà trường, khung đạo đức AI của UNESCO/OECD.",
    process: [
      "Tìm hiểu chính sách sử dụng AI trong môi trường học thuật.",
      "Phân tích rủi ro: đạo văn, sai lệch, thiên kiến, quyền riêng tư, phụ thuộc AI.",
      "Đối chiếu tình huống thực tế của bản thân khi dùng AI.",
      "Xây dựng bộ nguyên tắc cá nhân 7 điều.",
    ],
    evidence: "Ảnh bộ nguyên tắc & bảng phân tích rủi ro đạo đức AI.",
    custom: (
      <div className="glass-card soft">
        <h5>Chính sách & quan điểm AI trong đại học</h5>
        <p className="muted">
          AI được nhìn nhận là <b>công cụ hỗ trợ học tập</b>, <b>phương tiện tiếp cận tri thức</b> và <b>hỗ trợ sáng tạo/xử lý thông tin</b>.
          Đồng thời đặt ra vấn đề: đạo văn, gian lận học thuật, thiếu minh bạch, phụ thuộc công nghệ — nên các trường xây dựng
          định hướng và quy tắc sử dụng để bảo vệ trung thực học thuật.
        </p>

        <h5 style={{ marginTop: 16 }}>Thực nghiệm cá nhân với ChatGPT</h5>
        <ul className="ul-bullet">
          <li><b>Prompt 1:</b> Gợi ý dàn ý cho bài luận về AI trong giáo dục đại học.</li>
          <li><b>Prompt 2:</b> Viết phần mở đầu ~150 từ theo phong cách học thuật.</li>
          <li><b>Prompt 3:</b> Nêu 3 tác động tích cực + 2 tác động tiêu cực của AI trong giáo dục.</li>
          <li><b>Prompt 4:</b> Viết đoạn kết luận ngắn theo phong cách học thuật.</li>
        </ul>
        <p className="muted">
          Quy trình xử lý đầu ra: (1) kiểm tra độ chính xác, (2) đối chiếu tài liệu học thuật, (3) chỉnh sửa văn phong,
          (4) bổ sung quan điểm & ví dụ cá nhân → đảm bảo bài giữ tính cá nhân và đúng đạo đức học thuật.
        </p>

        <h5 style={{ marginTop: 16 }}>Ranh giới hỗ trợ hợp lý ↔ gian lận</h5>
        <div className="table-wrap">
          <table className="cmp-table">
            <thead><tr><th>Hợp lý (được khuyến khích)</th><th>Gian lận học thuật</th></tr></thead>
            <tbody>
              <tr><td>Gợi ý ý tưởng, dàn ý</td><td>Nộp nguyên văn nội dung AI tạo</td></tr>
              <tr><td>Hỗ trợ tìm tài liệu</td><td>Không tự nghiên cứu hay chỉnh sửa</td></tr>
              <tr><td>Kiểm tra lỗi diễn đạt</td><td>Không trích dẫn việc sử dụng AI</td></tr>
              <tr><td>Xây dựng bố cục logic</td><td>Dùng AI trong kiểm tra trái quy định</td></tr>
            </tbody>
          </table>
        </div>

        <h5 style={{ marginTop: 16 }}>Bộ 7 nguyên tắc cá nhân</h5>
        <ol className="ol num">
          <li>Sử dụng AI như công cụ hỗ trợ, không thay thế tư duy cá nhân.</li>
          <li>Luôn kiểm tra và xác minh thông tin do AI cung cấp.</li>
          <li>Không sao chép nguyên văn nội dung từ AI.</li>
          <li>Minh bạch và trích dẫn khi sử dụng AI trong học tập.</li>
          <li>Tôn trọng đạo đức học thuật và quyền sở hữu trí tuệ.</li>
          <li>Kết hợp AI với tư duy phản biện và nghiên cứu độc lập.</li>
          <li>Sử dụng AI nhằm nâng cao kiến thức và kỹ năng của bản thân.</li>
        </ol>

        <h5 style={{ marginTop: 16 }}>Tác động 2 mặt lên quá trình học</h5>
        <div className="table-wrap">
          <table className="cmp-table">
            <thead><tr><th>Tích cực</th><th>Tiêu cực</th></tr></thead>
            <tbody>
              <tr><td>Tiếp cận kiến thức nhanh hơn</td><td>Dễ phụ thuộc AI</td></tr>
              <tr><td>Tiết kiệm thời gian nghiên cứu</td><td>Giảm khả năng tư duy độc lập</td></tr>
              <tr><td>Cá nhân hoá việc học</td><td>Hạn chế kỹ năng viết & nghiên cứu nếu lạm dụng</td></tr>
              <tr><td>Phát triển kỹ năng công nghệ</td><td>Rủi ro đạo văn nếu không trích dẫn AI</td></tr>
            </tbody>
          </table>
        </div>

        <h5 style={{ marginTop: 16 }}>Phân tích rủi ro & giải pháp</h5>
        <div className="table-wrap">
          <table className="cmp-table">
            <thead><tr><th>Vấn đề</th><th>Rủi ro</th><th>Giải pháp cá nhân</th></tr></thead>
            <tbody>
              <tr><td>Đạo văn</td><td>Copy nguyên văn AI</td><td>Viết lại bằng ngôn ngữ cá nhân, trích dẫn AI</td></tr>
              <tr><td>Sai lệch thông tin</td><td>AI “bịa” dữ kiện</td><td>Đối chiếu ≥ 2 nguồn học thuật</td></tr>
              <tr><td>Thiên kiến thuật toán</td><td>Kết quả thiên lệch</td><td>Đưa nhiều góc nhìn, phản biện</td></tr>
              <tr><td>Quyền riêng tư</td><td>Rò rỉ dữ liệu cá nhân</td><td>Không nhập thông tin nhạy cảm</td></tr>
              <tr><td>Phụ thuộc AI</td><td>Mất khả năng tự học</td><td>Chỉ dùng AI ở bước gợi ý</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    ),
    analysis: [
      "AI vừa mở ra cơ hội tiếp cận tri thức, cá nhân hoá học tập, vừa đặt ra rủi ro đạo văn, thiên kiến và phụ thuộc.",
      "Ranh giới hợp lý vs. gian lận nằm ở việc có tự nghiên cứu, chỉnh sửa và trích dẫn AI hay không.",
      "Người học phải chủ động fact-check, viết lại bằng ngôn ngữ của mình để tôn trọng quyền sở hữu trí tuệ.",
      "Bộ nguyên tắc cá nhân 7 điều là “la bàn” đạo đức khi làm việc với AI trong học thuật.",
    ],
    lesson: [
      "Trách nhiệm số là kỹ năng quan trọng trong thời đại AI – minh bạch việc sử dụng AI luôn tốt hơn giấu diếm.",
      "AI kết hợp với tư duy phản biện & tự học chủ động = con đường phát triển bền vững cho sinh viên.",
    ],
  },
];

// Physical filenames were kept from the initial upload order. The mapping below
// aligns each website Bài with the PDF whose CONTENT actually matches it.
export const EVIDENCE_FILES = [
  "/evidence/bai5-sang-tao-noi-dung-ai.pdf", // Bài 1 – Quản lý file (nội dung thực tế nằm ở file này)
  "/evidence/bai1-quan-ly-file.pdf",         // Bài 2 – Tìm kiếm học thuật
  "/evidence/bai4-cong-tac-truc-tuyen.pdf",  // Bài 3 – Prompt Engineering
  "/evidence/bai3-prompt-engineering.pdf",   // Bài 4 – Cộng tác trực tuyến
  "/evidence/bai2-tim-kiem-hoc-thuat.pdf",   // Bài 5 – Sáng tạo nội dung AI
  "/evidence/bai6-ai-co-trach-nhiem.pdf",    // Bài 6 – AI có trách nhiệm
];

export const EVIDENCE_IMAGES: string[][] = [
  ["/evidence/img/bai5-1.jpg", "/evidence/img/bai5-2.jpg", "/evidence/img/bai5-3.jpg", "/evidence/img/bai5-4.jpg"],
  ["/evidence/img/bai1-1.jpg", "/evidence/img/bai1-2.jpg", "/evidence/img/bai1-3.jpg"],
  ["/evidence/img/bai4-1.jpg", "/evidence/img/bai4-2.jpg", "/evidence/img/bai4-3.jpg", "/evidence/img/bai4-4.jpg", "/evidence/img/bai4-5.jpg", "/evidence/img/bai4-6.jpg", "/evidence/img/bai4-7.jpg"],
  ["/evidence/img/bai3-1.jpg", "/evidence/img/bai3-2.jpg", "/evidence/img/bai3-3.jpg", "/evidence/img/bai3-4.jpg"],
  ["/evidence/img/bai2-1.jpg", "/evidence/img/bai2-2.jpg", "/evidence/img/bai2-3.jpg", "/evidence/img/bai2-4.jpg"],
  ["/evidence/img/bai6-1.jpg", "/evidence/img/bai6-2.jpg", "/evidence/img/bai6-3.jpg", "/evidence/img/bai6-4.jpg", "/evidence/img/bai6-5.jpg", "/evidence/img/bai6-6.jpg", "/evidence/img/bai6-7.jpg"],
];



const EVIDENCE = [
  { title: "Bài 1 – Quản lý file & thư mục", desc: "Bản PDF minh chứng hệ thống thư mục & quy tắc đặt tên.", gradient: "linear-gradient(135deg,#ffd6e7,#cfe4ff)", file: EVIDENCE_FILES[0] },
  { title: "Bài 2 – Tìm kiếm học thuật", desc: "Bản PDF minh chứng kết quả tìm kiếm & bảng đánh giá nguồn.", gradient: "linear-gradient(135deg,#cfe4ff,#e7dcff)", file: EVIDENCE_FILES[1] },
  { title: "Bài 3 – Prompt Engineering", desc: "Bản PDF prompt ban đầu, prompt cải tiến và phản hồi của AI.", gradient: "linear-gradient(135deg,#ffe5d0,#ffd6e7)", file: EVIDENCE_FILES[2] },
  { title: "Bài 4 – Cộng tác trực tuyến", desc: "Bản PDF bảng công việc nhóm & phân công tiến độ.", gradient: "linear-gradient(135deg,#d6f5e6,#cfe4ff)", file: EVIDENCE_FILES[3] },
  { title: "Bài 5 – Sáng tạo nội dung AI", desc: "Bản PDF sản phẩm truyền thông do em biên tập cùng AI.", gradient: "linear-gradient(135deg,#e7dcff,#ffd6e7)", file: EVIDENCE_FILES[4] },
  { title: "Bài 6 – AI có trách nhiệm", desc: "Bản PDF bộ nguyên tắc & phân tích rủi ro đạo đức AI.", gradient: "linear-gradient(135deg,#cfe4ff,#d6f5e6)", file: EVIDENCE_FILES[5] },
];

const SKILLS = [
  { name: "Quản lý tệp & dữ liệu số", desc: "Tổ chức thư mục, đặt tên file, sao lưu đám mây.", level: 92, use: "Học tập, cộng tác nhóm", icon: FolderTree },
  { name: "Tìm kiếm thông tin học thuật", desc: "Toán tử nâng cao, Google Scholar, cơ sở dữ liệu.", level: 88, use: "Nghiên cứu, viết luận", icon: Search },
  { name: "Đánh giá độ tin cậy của nguồn", desc: "Phân tích tác giả, năm, tổ chức, kiểm chứng chéo.", level: 85, use: "Phản biện thông tin", icon: ShieldCheck },
  { name: "Viết prompt hiệu quả", desc: "Role – Context – Task – Format – Criteria.", level: 90, use: "Học tập với AI", icon: Sparkles },
  { name: "Làm việc nhóm trực tuyến", desc: "Kanban, phân công, theo dõi tiến độ nhóm.", level: 87, use: "Dự án môn học", icon: Users },
  { name: "Sáng tạo nội dung số bằng AI", desc: "Kịch bản, ảnh, giọng đọc, video ngắn.", level: 84, use: "Truyền thông học tập", icon: Video },
  { name: "Sử dụng AI có trách nhiệm", desc: "Đạo đức AI, kiểm chứng, ghi chú AI.", level: 93, use: "Mọi hoạt động học tập", icon: ShieldCheck },
  { name: "Tự đánh giá & cải thiện", desc: "Phản chiếu, đặt mục tiêu, cải tiến liên tục.", level: 89, use: "Phát triển bản thân", icon: TrendingUp },
];

/* ============= CSS ============= */
const css = `
:root{
  --pink-50:#fff5f9; --pink-100:#ffe4ef; --pink-200:#ffd0e3; --pink-300:#ffb4d1; --pink-500:#ff7fb1;
  --blue-50:#f2f8ff; --blue-100:#e2eeff; --blue-200:#cfe0ff; --blue-300:#a9c6ff; --blue-500:#5b8def; --blue-700:#2f5fd1;
  --ink-900:#1b2340; --ink-700:#3a4468; --ink-500:#6b7492; --ink-300:#a7adc3;
  --bg:#fbf8fd; --card:#ffffffcc; --border:#eadff1;
  --shadow-sm:0 4px 16px -8px rgba(91,141,239,.25);
  --shadow-md:0 20px 40px -20px rgba(91,141,239,.35);
  --grad-hero: radial-gradient(1200px 600px at 10% 0%, #ffe4ef 0%, transparent 60%),
               radial-gradient(1000px 600px at 90% 10%, #e2eeff 0%, transparent 60%),
               linear-gradient(180deg,#fbf8fd,#fff);
}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
.portfolio-root{
  font-family:'Be Vietnam Pro','Inter',system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;
  color:var(--ink-900); background:var(--bg); line-height:1.65;
}
img{max-width:100%}

/* Fonts */
@import url('https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800&family=Playfair+Display:wght@600;700&display=swap');

h1,h2,h3,h4,h5{font-family:'Playfair Display','Be Vietnam Pro',serif; color:var(--ink-900); margin:0}
p{margin:0; color:var(--ink-700)}
.muted{color:var(--ink-500); font-size:.92rem}

/* ---- Nav ---- */
.nav{position:sticky; top:0; z-index:50; backdrop-filter:blur(14px); background:rgba(255,255,255,.75); border-bottom:1px solid var(--border)}
.nav-inner{max-width:1200px; margin:0 auto; padding:14px 22px; display:flex; align-items:center; justify-content:space-between; gap:16px}
.nav-brand{display:flex; align-items:center; gap:10px; font-weight:700; background:none; border:0; cursor:pointer; color:var(--ink-900); font-size:1rem}
.brand-dot{width:12px; height:12px; border-radius:50%; background:linear-gradient(135deg,var(--pink-500),var(--blue-500)); box-shadow:0 0 0 4px #fff, 0 0 0 5px var(--pink-200)}
.nav-links{display:flex; gap:6px; flex-wrap:wrap}
.nav-links button{background:none; border:0; padding:8px 12px; border-radius:999px; cursor:pointer; color:var(--ink-700); font-weight:500; transition:.25s}
.nav-links button:hover{background:var(--pink-100); color:var(--ink-900)}
.nav-toggle{display:none; background:none; border:1px solid var(--border); border-radius:10px; padding:8px; cursor:pointer}
.nav-mobile{display:none; flex-direction:column; padding:10px 22px 16px; gap:6px; background:#fff; border-bottom:1px solid var(--border)}
.nav-mobile button{background:none; border:0; text-align:left; padding:10px 12px; border-radius:10px; cursor:pointer; color:var(--ink-700)}
.nav-mobile button:hover{background:var(--blue-100)}

/* ---- Hero ---- */
.hero{position:relative; overflow:hidden; padding:70px 22px 90px; background:var(--grad-hero)}
.hero-inner{max-width:1200px; margin:0 auto; display:grid; grid-template-columns:1.2fr .9fr; gap:48px; align-items:center; position:relative; z-index:1}
.hero-blob{position:absolute; border-radius:50%; filter:blur(60px); opacity:.55; pointer-events:none}
.blob-1{width:340px; height:340px; background:var(--pink-200); top:-60px; left:-60px}
.blob-2{width:420px; height:420px; background:var(--blue-200); bottom:-120px; right:-80px}
.blob-3{width:260px; height:260px; background:#e7dcff; top:40%; right:20%}
.chip{display:inline-block; padding:6px 14px; border-radius:999px; background:#fff; border:1px solid var(--border); color:var(--blue-700); font-size:.82rem; font-weight:600; margin-bottom:18px; box-shadow:var(--shadow-sm)}
.hero h1{font-size:clamp(2.2rem,4.6vw,3.6rem); line-height:1.15; letter-spacing:-.5px}
.hero-sub{margin-top:14px; font-size:1.15rem; color:var(--ink-700)}
.hero-desc{margin-top:14px; color:var(--ink-500); max-width:560px}
.hero-cta{display:flex; flex-wrap:wrap; gap:10px; margin-top:26px}
.btn{display:inline-flex; align-items:center; gap:6px; padding:11px 18px; border-radius:999px; font-weight:600; cursor:pointer; border:1px solid transparent; transition:.25s; font-size:.94rem}
.btn-primary{background:linear-gradient(135deg,var(--pink-500),var(--blue-500)); color:#fff; box-shadow:var(--shadow-sm)}
.btn-primary:hover{transform:translateY(-2px); box-shadow:var(--shadow-md)}
.btn-ghost{background:#fff; border-color:var(--border); color:var(--ink-700)}
.btn-ghost:hover{background:var(--pink-50); border-color:var(--pink-200); color:var(--ink-900)}

.hero-card{background:#fff; border:1px solid var(--border); border-radius:28px; padding:28px; box-shadow:var(--shadow-md); text-align:center; position:relative}
.avatar-wrap{display:inline-block; position:relative; margin-bottom:14px}
.avatar{width:110px; height:110px; border-radius:50%; background:linear-gradient(135deg,var(--pink-200),var(--blue-200)); display:flex; align-items:center; justify-content:center; font-family:'Playfair Display',serif; font-size:2.4rem; color:var(--ink-900); font-weight:700; overflow:hidden}
.avatar.avatar-photo{padding:0}
.avatar.avatar-photo img{width:100%; height:100%; object-fit:cover; display:block}
.about-avatar.about-avatar-photo{overflow:hidden; padding:0}
.about-avatar.about-avatar-photo img{width:100%; height:100%; object-fit:cover; display:block; border-radius:50%}
.avatar-ring{position:absolute; inset:-8px; border-radius:50%; border:2px dashed var(--pink-300); animation:spin 22s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.hero-tags{display:flex; flex-wrap:wrap; gap:6px; justify-content:center; margin:14px 0 18px}
.hero-tags span{display:inline-flex; align-items:center; gap:5px; padding:5px 10px; border-radius:999px; background:var(--blue-50); color:var(--blue-700); font-size:.78rem; border:1px solid var(--blue-100)}
.hero-stats{display:grid; grid-template-columns:repeat(3,1fr); gap:10px; margin-top:8px}
.hero-stats>div{background:var(--pink-50); border:1px solid var(--pink-100); border-radius:16px; padding:12px 6px}
.hero-stats b{display:block; font-size:1.4rem; color:var(--ink-900); font-family:'Playfair Display',serif}
.hero-stats span{font-size:.75rem; color:var(--ink-500)}

/* ---- Section ---- */
.section{padding:90px 22px}
.section-alt{background:linear-gradient(180deg,#fdf5fa,#f4f8ff)}
.sec-head{max-width:760px; margin:0 auto 50px; text-align:center}
.kicker{display:inline-block; padding:5px 12px; border-radius:999px; background:var(--blue-100); color:var(--blue-700); font-size:.78rem; font-weight:700; letter-spacing:.4px; text-transform:uppercase}
.sec-head h2{font-size:clamp(1.8rem,3vw,2.6rem); margin:12px 0 10px}
.sec-head p{color:var(--ink-500)}

/* ---- Reveal ---- */
.reveal{opacity:0; transform:translateY(24px); transition:opacity .7s ease, transform .7s ease}
.reveal.is-visible{opacity:1; transform:none}

/* ---- About ---- */
.about-grid{max-width:1100px; margin:0 auto; display:grid; grid-template-columns:.85fr 1.15fr; gap:28px}
.about-card{background:#fff; border:1px solid var(--border); border-radius:24px; padding:28px; text-align:center; box-shadow:var(--shadow-sm)}
.about-avatar{width:96px; height:96px; margin:0 auto 14px; border-radius:50%; background:linear-gradient(135deg,var(--pink-200),var(--blue-200)); display:flex; align-items:center; justify-content:center; font-family:'Playfair Display'; font-size:2rem; font-weight:700}
.about-info{list-style:none; padding:0; margin:16px 0 0; display:grid; gap:10px; text-align:left}
.about-info li{display:flex; gap:8px; align-items:center; color:var(--ink-700); font-size:.95rem}
.about-info svg{color:var(--blue-500); flex-shrink:0}
.about-goal{margin-top:18px; padding:14px 16px; border-radius:16px; background:linear-gradient(135deg,#fff0f6,#eaf2ff); border:1px solid var(--border); text-align:left}
.about-goal h4{display:flex; align-items:center; gap:6px; margin:0 0 6px; font-size:.95rem; color:var(--pink-600)}
.about-goal p{margin:0; font-size:.9rem; color:var(--ink-700); line-height:1.55}
.about-right{display:grid; gap:20px}
.glass-card{background:#fff; border:1px solid var(--border); border-radius:22px; padding:24px; box-shadow:var(--shadow-sm)}
.glass-card.soft{background:linear-gradient(180deg,#fff,#fef5fa); margin:14px 0}
.glass-card h4{display:flex; align-items:center; gap:8px; margin-bottom:14px; font-size:1.15rem}
.glass-card h4 svg{color:var(--pink-500)}
.glass-card h5{margin:0 0 10px; font-size:1rem; color:var(--ink-900)}
.interest-list{display:grid; grid-template-columns:repeat(2,1fr); gap:10px}
.interest{display:flex; align-items:center; gap:10px; padding:10px 12px; border-radius:14px; background:var(--pink-50); border:1px solid var(--pink-100); font-size:.9rem}
.interest-ic{width:32px; height:32px; border-radius:10px; background:#fff; display:flex; align-items:center; justify-content:center; color:var(--pink-500)}
.goal-list{list-style:none; padding:0; margin:0; display:grid; gap:10px}
.goal-list li{display:flex; gap:8px; align-items:flex-start; color:var(--ink-700); font-size:.94rem}
.goal-list svg{color:var(--blue-500); flex-shrink:0; margin-top:4px}

/* ---- Timeline ---- */
.timeline{max-width:1000px; margin:0 auto; position:relative; padding:20px 0}
.timeline::before{content:""; position:absolute; left:50%; top:0; bottom:0; width:3px; background:linear-gradient(180deg,var(--pink-200),var(--blue-200)); transform:translateX(-50%); border-radius:3px}
.tl-item{position:relative; width:50%; padding:12px 40px; display:flex}
.tl-item.right{margin-left:50%; justify-content:flex-start}
.tl-item.left{justify-content:flex-end}
.tl-dot{position:absolute; top:26px; width:44px; height:44px; border-radius:50%; background:#fff; border:3px solid var(--pink-300); display:flex; align-items:center; justify-content:center; color:var(--pink-500); box-shadow:var(--shadow-sm)}
.tl-item.left .tl-dot{right:-22px}
.tl-item.right .tl-dot{left:-22px}
.tl-card{background:#fff; border:1px solid var(--border); border-radius:20px; padding:22px; max-width:420px; box-shadow:var(--shadow-sm); transition:.3s}
.tl-card:hover{transform:translateY(-4px); box-shadow:var(--shadow-md); border-color:var(--pink-200)}
.tl-num{display:inline-block; padding:3px 10px; border-radius:999px; background:var(--blue-100); color:var(--blue-700); font-size:.72rem; font-weight:700; letter-spacing:.4px; text-transform:uppercase}
.tl-card h4{margin:8px 0; font-size:1.1rem}
.tl-card p{font-size:.9rem; color:var(--ink-500)}
.progress{height:8px; border-radius:999px; background:var(--pink-50); overflow:hidden; margin-top:12px; border:1px solid var(--pink-100)}
.progress span{display:block; height:100%; background:linear-gradient(90deg,var(--pink-300),var(--blue-300)); border-radius:999px; transition:width 1s ease}
.link{background:none; border:0; color:var(--blue-700); font-weight:600; margin-top:10px; cursor:pointer; display:inline-flex; align-items:center; gap:4px; padding:0}
.link:hover{color:var(--pink-500)}

/* ---- Projects ---- */
.projects{max-width:1100px; margin:0 auto; display:grid; gap:36px}
.proj{background:#fff; border:1px solid var(--border); border-radius:28px; padding:32px; box-shadow:var(--shadow-sm); scroll-margin-top:90px}
.proj-head{display:flex; gap:16px; align-items:flex-start; flex-wrap:wrap; margin-bottom:20px}
.proj-ic{width:52px; height:52px; border-radius:16px; background:linear-gradient(135deg,var(--pink-100),var(--blue-100)); display:flex; align-items:center; justify-content:center; color:var(--pink-500); flex-shrink:0}
.proj-num{display:inline-block; padding:3px 10px; border-radius:999px; background:var(--pink-100); color:var(--pink-500); font-size:.72rem; font-weight:700; text-transform:uppercase; letter-spacing:.4px}
.proj-head h3{margin:6px 0; font-size:1.3rem}
.proj-tags{display:flex; flex-wrap:wrap; gap:6px; margin-left:auto}
.tag{display:inline-block; padding:4px 10px; border-radius:999px; background:var(--blue-50); color:var(--blue-700); font-size:.75rem; border:1px solid var(--blue-100)}
.proj-grid{display:grid; grid-template-columns:repeat(2,1fr); gap:18px}
.proj-grid.two{margin-top:18px}
.block{background:var(--pink-50); border:1px solid var(--pink-100); border-radius:18px; padding:18px}
.block-title{display:flex; align-items:center; gap:8px; font-weight:700; color:var(--ink-900); margin-bottom:8px; font-size:.95rem}
.block-title svg{color:var(--pink-500)}
.block-body{color:var(--ink-700); font-size:.94rem}
.ol{padding-left:20px; margin:0; display:grid; gap:6px}
.ol.num{list-style:decimal}
.dot-list{list-style:none; padding:0; margin:0; display:grid; gap:8px}
.dot-list li{padding-left:18px; position:relative; color:var(--ink-700); font-size:.94rem}
.dot-list li::before{content:""; position:absolute; left:0; top:9px; width:8px; height:8px; border-radius:50%; background:linear-gradient(135deg,var(--pink-500),var(--blue-500))}
.ph{border:2px dashed var(--pink-200); border-radius:14px; padding:22px; text-align:center; color:var(--pink-500); display:flex; flex-direction:column; align-items:center; gap:8px; background:#fff}
.ph span{color:var(--ink-500); font-size:.85rem}
.proj-custom{margin-top:6px}
.code{display:block; font-family:ui-monospace,'JetBrains Mono',monospace; background:#fff; border:1px solid var(--border); border-radius:10px; padding:8px 12px; color:var(--blue-700); font-size:.85rem; margin:4px 0}
.op-list{display:grid; grid-template-columns:repeat(2,1fr); gap:8px}
.op{background:#fff; border:1px solid var(--border); border-radius:12px; padding:8px 12px; font-size:.85rem; display:flex; gap:8px; align-items:baseline}
.op b{color:var(--pink-500); font-family:ui-monospace,monospace}
.op span{color:var(--ink-500); font-family:ui-monospace,monospace; font-size:.8rem}
.table-wrap{overflow-x:auto; border-radius:12px; border:1px solid var(--border); background:#fff}
.cmp-table{width:100%; border-collapse:collapse; font-size:.88rem}
.cmp-table th,.cmp-table td{padding:10px 12px; text-align:left; border-bottom:1px solid var(--border); vertical-align:top}
.cmp-table th{background:var(--pink-50); color:var(--ink-900); font-weight:700; font-size:.82rem; text-transform:uppercase; letter-spacing:.3px}
.cmp-table tr:last-child td{border-bottom:0}
.cmp-table tr:hover td{background:var(--blue-50)}
.two-col{display:grid; grid-template-columns:1fr 1fr; gap:16px}
.prompt-box{background:#fff; border:1px solid var(--border); border-radius:14px; padding:16px}
.prompt-tag{display:inline-block; padding:3px 10px; border-radius:999px; font-size:.72rem; font-weight:700; margin-bottom:8px; text-transform:uppercase; letter-spacing:.4px}
.prompt-tag.warn{background:#fff0e0; color:#c96b1a}
.prompt-tag.good{background:#e2f5e6; color:#1f7a3e}
.badge{display:inline-block; padding:3px 10px; border-radius:999px; font-size:.72rem; font-weight:700}
.badge.done{background:#e2f5e6; color:#1f7a3e}
.badge.doing{background:#e2eeff; color:var(--blue-700)}
.badge.todo{background:#f1eaf5; color:#7a5aa2}
.badge.review{background:#fff0e0; color:#c96b1a}

/* ---- Gallery ---- */
.gallery{max-width:1200px; margin:0 auto; display:grid; grid-template-columns:repeat(3,1fr); gap:22px}
.ev-card{background:#fff; border:1px solid var(--border); border-radius:22px; overflow:hidden; box-shadow:var(--shadow-sm); transition:.3s}
.ev-card:hover{transform:translateY(-6px); box-shadow:var(--shadow-md)}
.ev-img{height:180px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:8px; color:#fff; text-shadow:0 1px 2px rgba(0,0,0,.15)}
.ev-img span{font-size:.82rem}
.ev-body{padding:20px}
.ev-body h4{font-size:1.05rem; margin-bottom:6px}
.ev-body p{font-size:.9rem; color:var(--ink-500); margin-bottom:10px}

/* ---- Skills ---- */
.skills{max-width:1200px; margin:0 auto; display:grid; grid-template-columns:repeat(2,1fr); gap:20px}
.skill-card{background:#fff; border:1px solid var(--border); border-radius:20px; padding:22px; box-shadow:var(--shadow-sm); transition:.3s}
.skill-card:hover{transform:translateY(-4px); border-color:var(--pink-200)}
.skill-head{display:flex; align-items:center; gap:12px; margin-bottom:8px}
.skill-ic{width:42px; height:42px; border-radius:12px; background:linear-gradient(135deg,var(--pink-100),var(--blue-100)); display:flex; align-items:center; justify-content:center; color:var(--blue-700)}
.skill-head h4{font-size:1.05rem}
.skill-foot{display:flex; justify-content:space-between; align-items:center; margin-top:10px; font-size:.85rem; color:var(--ink-500)}
.skill-foot b{color:var(--blue-700); font-family:'Playfair Display'; font-size:1.05rem}

/* ---- Conclusion ---- */
.conclusion{max-width:1100px; margin:0 auto; display:grid; gap:22px}
.future-grid{display:grid; grid-template-columns:repeat(3,1fr); gap:14px; margin-top:10px}
.future-grid>div{background:var(--blue-50); border:1px solid var(--blue-100); border-radius:14px; padding:14px}
.future-grid b{color:var(--blue-700); display:block; margin-bottom:4px}
.future-grid p{font-size:.9rem; color:var(--ink-700)}

/* ---- Footer ---- */
.footer{background:linear-gradient(135deg,#2a2f52,#3f2e5c); color:#f0e8f5; padding:60px 22px 30px; margin-top:40px}
.footer-inner{max-width:1100px; margin:0 auto; display:grid; grid-template-columns:1.2fr 1fr 1fr; gap:32px}
.footer-brand{color:#fff; font-family:'Playfair Display'; font-size:1.4rem; margin-bottom:6px}
.footer p{color:#c9bfd8; font-size:.9rem; margin:4px 0}
.footer b{color:#fff; display:block; margin-bottom:6px}
.footer-note{max-width:1100px; margin:26px auto 0; padding-top:20px; border-top:1px solid rgba(255,255,255,.12); text-align:center; color:#b6a9c7; font-size:.85rem}

/* ---- Back to top ---- */
.to-top{position:fixed; right:22px; bottom:22px; width:48px; height:48px; border-radius:50%; border:0; cursor:pointer; background:linear-gradient(135deg,var(--pink-500),var(--blue-500)); color:#fff; box-shadow:var(--shadow-md); display:flex; align-items:center; justify-content:center; z-index:60; transition:.3s}
.to-top:hover{transform:translateY(-4px)}

/* ---- Responsive ---- */
@media (max-width: 960px){
  .nav-links{display:none}
  .nav-toggle{display:inline-flex}
  .nav-mobile{display:flex}
  .hero-inner{grid-template-columns:1fr; gap:32px}
  .about-grid{grid-template-columns:1fr}
  .timeline::before{left:20px}
  .tl-item{width:100%; padding-left:56px; padding-right:0; justify-content:flex-start !important; margin-left:0 !important}
  .tl-item .tl-dot{left:-2px !important; right:auto !important}
  .proj-grid{grid-template-columns:1fr}
  .gallery{grid-template-columns:repeat(2,1fr)}
  .skills{grid-template-columns:1fr}
  .two-col{grid-template-columns:1fr}
  .future-grid{grid-template-columns:1fr}
  .op-list{grid-template-columns:1fr}
  .footer-inner{grid-template-columns:1fr}
}
@media (max-width: 560px){
  .section{padding:60px 18px}
  .hero{padding:50px 18px 70px}
  .gallery{grid-template-columns:1fr}
  .proj-tags{margin-left:0}
  .interest-list{grid-template-columns:1fr}
}
.pdf-ph{display:flex; flex-direction:column; align-items:flex-start; gap:10px; padding:16px}
.pdf-btn{display:inline-flex; align-items:center; gap:6px; padding:8px 14px; border-radius:999px; background:linear-gradient(135deg,var(--pink-300),var(--blue-300)); color:#fff; font-weight:600; font-size:13px; text-decoration:none; box-shadow:var(--shadow-sm)}
.pdf-btn:hover{transform:translateY(-1px)}
.pdf-frame{width:100%; height:520px; margin-top:12px; border:1px solid var(--border); border-radius:14px; background:#fff; box-shadow:var(--shadow-sm)}
@media (max-width: 700px){ .pdf-frame{height:380px} }
.block-wide{grid-column:1 / -1}
.ev-shots{display:grid; grid-template-columns:repeat(auto-fill,minmax(200px,1fr)); gap:14px; margin-top:14px}
.ev-shot{position:relative; display:block; border-radius:14px; overflow:hidden; border:1px solid var(--border); background:#fff; box-shadow:var(--shadow-sm); transition:transform .25s ease, box-shadow .25s ease}
.ev-shot:hover{transform:translateY(-3px); box-shadow:var(--shadow-md)}
.ev-shot img{display:block; width:100%; height:auto; aspect-ratio:1/1.35; object-fit:cover; object-position:top center}
.ev-shot-cap{position:absolute; left:8px; bottom:8px; padding:3px 10px; border-radius:999px; background:rgba(27,35,64,.72); color:#fff; font-size:11px; font-weight:600; letter-spacing:.3px}
.ev-img-photo{padding:0 !important; overflow:hidden}
.ev-img-photo img{width:100%; height:100%; object-fit:cover; object-position:top center; display:block}
`;
