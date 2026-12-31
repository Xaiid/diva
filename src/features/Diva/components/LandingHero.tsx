import { useLang } from "../../../context/LanguageContext";

export function LandingHero({ onStart }: { onStart: () => void }) {
  const { t } = useLang();
  const d = t.disclaimer;

  return (
    <section className="landing">
      <div className="landing-sky" aria-hidden="true">
        <span className="spark spark-a" />
        <span className="spark spark-b" />
        <span className="spark spark-c" />
        <span className="spark spark-d" />
      </div>
      <div className="landing-hero">
        <div>
          <p className="landing-kicker">{t.header.subtitle}</p>
          <h1>{t.header.title}</h1>
          <p className="landing-lede">
            <strong>{d.p1Before}</strong>
            {d.p1After}{" "}
            <a href="https://www.divacenter.eu" target="_blank" rel="noreferrer">
              divacenter.eu
            </a>
          </p>
          <button type="button" className="primary landing-start" onClick={onStart}>
            {t.letsGo}
          </button>
        </div>
        <div className="landing-shots">
          <img src="/landing/home.png" alt="DIVA check-in welcome screen" />
          <img src="/landing/focus.png" alt="DIVA attention questions for grown-up and childhood" />
        </div>
      </div>
    </section>
  );
}
