// src/sections/Films.jsx
// The films I wrote and directed, then the small slice-of-life pieces.
// A film can carry "extras" (teasers, songs, promos), shown on a small shelf
// under it, and "links" (like the soundtrack), shown next to "watch".
import { Fragment } from "react";
import Print from "../components/Print.jsx";
import useViewer from "../components/useViewer.jsx";
import { SubHead } from "../components/Heads.jsx";
import { Ink } from "../components/Hand.jsx";
import { directorReels, films, sliceOfLife, storyToLife } from "../data/work.js";
import { Shelf, Thumb } from "./ClientWork.jsx";

const extrasOf = (film) => (film.extras || []).map((x) => ({ ...x, client: film.title }));
const storyPages = storyToLife.flatMap((s) =>
  [s.sketch, s.screen].map((page) => ({ ...page, client: "Sano Chari, story to life" }))
);
const all = [
  ...films.flatMap((f) => [f, ...extrasOf(f)]),
  ...sliceOfLife,
  ...directorReels,
  ...storyPages,
];

export default function Films() {
  const { open, viewer } = useViewer(all);
  return (
    <section id="films" className="block films" aria-labelledby="films-title">
      <SubHead
        id="films-title"
        title="films & stories"
        width={300}
        seed={41}
        note="Stories I wrote, directed and turned into films. Click any of them to watch."
      />

      <div className="selected-films">
        {films.map((film, i) => (
          <Fragment key={film.id}>
            <article className={i === 0 ? "selected-film selected-film--lead" : "selected-film"}>
              <Print
                item={film}
                onOpen={open}
                angle={i === 0 ? -0.6 : 0}
                tape={i === 0}
                tapeSeed={i + 3}
                ratio={film.ratio === "9/16" ? "4/5" : film.ratio}
              />
              <div className="selected-film-copy">
                <p className="film-credit">{film.tags.join(" · ")}</p>
                <h3 className="hand-title">{film.title}</h3>
                <p>{film.desc}</p>
                <p className="film-links">
                  <button type="button" className="text-link" onClick={() => open(film)}>
                    watch {film.title}
                  </button>
                  {film.links?.map((l) => (
                    <a key={l.href} className="text-link" href={l.href} target="_blank" rel="noreferrer">
                      {l.label}
                    </a>
                  ))}
                </p>
              </div>
            </article>
            {film.extras?.length > 0 && (
              <div className="film-extras">
                <h4 className="film-extras-title">more from {film.title}</h4>
                <Shelf label={`More from ${film.title}`} id={`extras-${film.id}`}>
                  {extrasOf(film).map((x) => (
                    <Thumb key={x.id} item={x} onOpen={open} />
                  ))}
                </Shelf>
              </div>
            )}
          </Fragment>
        ))}
      </div>

      {sliceOfLife.length > 0 && (
        <div className="slice">
          <header className="slice-head">
            <h3 className="slice-title">slice of life</h3>
            <p className="slice-note">Some small videos from my everyday life. Nothing big, just moments I wanted to keep.</p>
          </header>
          <div className="slice-grid">
            {sliceOfLife.map((f) => (
              <Print key={f.id} item={f} onOpen={open} tape={false} ratio="16/9">
                <span className="slice-name">{f.title}</span>
                {f.titleNe && <span className="slice-ne" lang="ne">{f.titleNe}</span>}
                <span className="typed">{f.desc}</span>
              </Print>
            ))}
          </div>
        </div>
      )}
      {directorReels.length > 0 && (
        <div className="slice slice--director">
          <header className="slice-head">
            <h3 className="slice-title">behind the camera</h3>
            <p className="slice-note">Me behind the camera. How we plan, shoot and talk about our films.</p>
          </header>
          <div className={`slice-grid ${directorReels.length === 5 ? "slice-grid--five" : "slice-grid--four"}`}>
            {directorReels.map((f) => (
              <Print key={f.id} item={f} onOpen={open} tape={false} ratio="4/5">
                <span className="slice-name">{f.title}</span>
                <span className="typed">{f.desc}</span>
              </Print>
            ))}
          </div>
        </div>
      )}
      {storyToLife.length > 0 && (
        <div className="slice slice--story">
          <header className="slice-head">
            <h3 className="slice-title">story to life</h3>
            <p className="slice-note">
              Sano Chari started in my notebook. I sketched every shot before we filmed it. Here are a few pages,
              first on paper, then with the real frames laid over them.
            </p>
          </header>
          <div className="story-pairs">
            {storyToLife.map((s, i) => {
              const [sketch, screen] = [s.sketch, s.screen].map((page) => storyPages.find((p) => p.id === page.id));
              return (
                <div key={s.id} className="story-pair">
                  <div className="story-pair-pages">
                    <Print item={sketch} onOpen={open} tape={i % 2 === 0} tapeSeed={i + 21} angle={i % 2 ? 0.8 : -0.8} ratio="4/5">
                      <span className="story-label">on paper</span>
                    </Print>
                    <Ink kind="arrow" w={34} h={16} size={3.2} seed={i + 31} className="story-arrow" />
                    <Print item={screen} onOpen={open} tape={false} angle={i % 2 ? -0.5 : 0.5} ratio="4/5">
                      <span className="story-label">on screen</span>
                    </Print>
                  </div>
                  <p className="story-cap">
                    <strong>{s.scene}.</strong> {s.note}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}
      {viewer}
    </section>
  );
}
