import SiteAnchor from "../components/SiteAnchor.jsx";
import useWorksScroll from "../hooks/useWorksScroll.js";
import DirectoryLayout from "../components/directory/DirectoryLayout.jsx";
import DirectoryProject from "../components/directory/DirectoryProject.jsx";
import SmallWorksGallery from "../components/directory/SmallWorksGallery.jsx";
import IllustrationGallery from "../components/directory/IllustrationGallery.jsx";
import PhotographyGallery from "../components/directory/PhotographyGallery.jsx";
import { directoryProjects, workCategories } from "../data/workDirectory.js";
import "../styles/works-home-alignment.css";

const playProjects = [
  ["像素譜", "写真の色や形を、いくつもの音に変える。", "https://pixel-score.koishi810.chatgpt.site"],
  ["shutgpt", "聞いても答えをくれない、ひねくれたAI。", "https://shutgpt.koishi810.chatgpt.site"],
  ["時間切片", "映像の時間を透明な塊にして、回して切ってみる。", "https://acrylic-time-study.koishi810.chatgpt.site"],
  ["ウスタラ", "砂の都を旅人の目線で歩く試作。", "https://ustala-walk-20261111.koishi810.chatgpt.site"],
  ["乾杯", "妙な相手と、ひたすら乾杯するゲーム。", "https://kanpai-prototype.koishi810.chatgpt.site"],
];

const playStyles = `
.directory-page-works .directory-play .directory-results-title { position: relative; top: auto; margin-bottom: 32px; }
.directory-play-content { position: relative; z-index: 5; margin: 0 clamp(20px, 7.1vw, 102.252px); max-width: 880px; color: #fff; mix-blend-mode: difference; padding: clamp(20px, 4vw, 52px); }
.directory-play-content > p { margin: 0 0 clamp(24px, 4vw, 42px); font-size: 15px; line-height: 1.6; }
.directory-play-content ul { list-style: none; padding: 0; margin: 0; border-top: 1px solid rgba(255, 255, 255, 0.32); }
.directory-play-content li { border-bottom: 1px solid rgba(255, 255, 255, 0.32); }
.directory-play-content li a { min-height: 60px; padding: 12px 0; box-sizing: border-box; display: grid; grid-template-columns: minmax(130px, 1fr) minmax(0, 2.4fr) auto; align-items: baseline; gap: 6px 20px; text-decoration: none; color: inherit; }
.directory-play-title { font-family: "Noto Serif JP", Georgia, serif; font-size: clamp(19px, 2.2vw, 28px); overflow-wrap: anywhere; }
.directory-play-description { font-size: 14px; line-height: 1.6; }
.directory-play-arrow { font-size: 17px; }
.directory-play-content li a:hover .directory-play-title, .directory-play-content li a:focus-visible .directory-play-title { text-decoration: underline; text-underline-offset: .24em; }
.directory-play-content li a:focus-visible { outline: 2px solid currentColor; outline-offset: 3px; }
@media print, (forced-colors: active) {
  .directory-play-content { color: CanvasText; mix-blend-mode: normal; }
  .directory-play-content ul, .directory-play-content li { border-color: currentColor; }
}
@media (max-width: 700px) {
  .directory-play-content li a { grid-template-columns: minmax(0, 1fr) auto; }
  .directory-play-description { grid-column: 1; grid-row: 2; }
  .directory-play-arrow { grid-column: 2; grid-row: 1; }
}
`;

export default function Works() {
  const resultsRef = useWorksScroll();
  return (
    <DirectoryLayout title="Works" variant="works">
      <section className="directory-intro" aria-labelledby="works-title">
        <h1 className="directory-title" id="works-title">Works</h1>
        <nav className="directory-category-index" aria-label="Work categories">
          {workCategories.map((category) => (
            <SiteAnchor href={`#category-${category.id}`} key={category.id}>
              <span>{category.number}</span><span>{category.label}</span>
            </SiteAnchor>
          ))}
          <SiteAnchor href="#category-himatsubushi"><span>07</span><span>暇つぶし</span></SiteAnchor>
        </nav>
      </section>
      <div className="directory-results" ref={resultsRef}>
        {workCategories.map((category) => (
          <section
            className={`directory-category${category.gallery ? " directory-category-gallery" : ""}`}
            id={`category-${category.id}`}
            aria-labelledby={`category-title-${category.id}`}
            key={category.id}
          >
            <h2 className="directory-results-title" id={`category-title-${category.id}`}>
              {category.label}
            </h2>
            {category.gallery === "illustration" ? <IllustrationGallery /> : category.gallery === "photography" ? <PhotographyGallery /> : category.projectSlugs.length ? (
              <div className="directory-project-list">
                {category.projectSlugs.map((slug) => (
                  <div className="directory-work-step" key={slug}>
                    <DirectoryProject project={directoryProjects.find((project) => project.slug === slug)} />
                  </div>
                ))}
              </div>
            ) : (
              <p className="directory-category-empty">現在、掲載作品はありません。</p>
            )}
            {category.id === "other" ? <SmallWorksGallery /> : null}
          </section>
        ))}
        <section className="directory-category directory-category-gallery directory-play" id="category-himatsubushi" aria-labelledby="category-title-himatsubushi">
          <style>{playStyles}</style>
          <h2 className="directory-results-title" id="category-title-himatsubushi">暇つぶし</h2>
          <div className="directory-play-content">
            <p>AIとつくった、ちょっとした遊び道具。</p>
            <ul>
              {playProjects.map(([title, description, url]) => (
                <li key={url}>
                  <a href={url} target="_blank" rel="noopener noreferrer">
                    <span className="directory-play-title">{title}</span>
                    <span className="directory-play-description">{description}</span>
                    <span className="directory-play-arrow" aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </DirectoryLayout>
  );
}
