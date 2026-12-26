import { useEffect, useMemo, useState } from "react";
import "./MusoCredits.css";

// gen.wav's verified credits and chart rankings, pulled live from Muso.AI.
const MUSO_PROFILE_ID = "fb018981-8ec2-4e04-baf0-76e50250d9a4";
const MUSO_PROFILE_URL = `https://muso.ai/profile/${MUSO_PROFILE_ID}/credits`;
const MUSO_API = `https://api.platform.muso.ai/embed/v1/profile/${MUSO_PROFILE_ID}`;
const PAGE_SIZE = 50; // Muso's max page size

// Muso publishable key (mpk_…): read-only and meant to be public, so it's fine
// in the browser bundle. REACT_APP_MUSO_KEY overrides it.
const MUSO_KEY = process.env.REACT_APP_MUSO_KEY || "mpk_84d8203c3722048678488f4d8b31ca1ea35d69e0";

// Stream totals, added up by hand on 2026-12-20 (neither Muso's public API nor
// Spotify's exposes play counts, so update these manually):
// - Personal catalogue: Spotify plays on all Muso-credited tracks (~220K) +
//   YouTube views on the Music page videos (~12K).
// - Production catalogue: all of the above + YouTube views on placements
//   (FARIANA ~21.3M, Sevdaliza "Alibi" ~287.5M).
// Set STREAM_TOTALS to [] to hide them.
const STREAM_TOTALS = [
  { value: "230K+", label: "Artist" },
  { value: "308M+", label: "Total" },
];

// Placements that aren't on Muso yet, sorted in by release date. Each one
// drops out by itself once Muso lists a credit with the same title.
// pending: true marks ones still waiting on Muso verification (not shown on the site).
const yt = (id) => ({ link: `https://www.youtube.com/watch?v=${id}`, art: `https://i.ytimg.com/vi/${id}/mqdefault.jpg` });
const EXTRA_CREDITS = [
  { title: "Cascanueces", artists: ["Black Imperator", "Maffio"], roles: ["Engineer"], releaseDate: "2026-12-18", ...yt("Y80ED5rulDg") },
  { title: "Alibi", artists: ["Sevdaliza", "Pabllo Vittar", "Yseult"], roles: ["Background Vocals"], releaseDate: "2024-06-28", pending: true, ...yt("qVqFuokjRMc") },
  { title: "Mi Amiga Es Una P", artists: ["FARIANA"], roles: ["Engineer"], releaseDate: "2024-09-20", pending: true, ...yt("KUno0iPPBDY"), art: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/04/28/2f/04282f41-043d-867a-d950-468c38ebb2e9/198846095301.jpg/600x600bb.jpg" },
].map((x) => ({
  track: { id: `extra-${x.title}`, title: x.title },
  album: { albumArt: x.art, title: x.title },
  artists: x.artists.map((name) => ({ name })),
  credits: x.roles.map((child) => ({ child })),
  releaseDate: x.releaseDate,
  link: x.link,
  pending: x.pending,
}));
const titleKey = (t) => t.toLowerCase().replace(/[^a-z0-9]/g, "");

// Corrected roles where Muso's listing is wrong, matched by the start of the
// title (so remixes / versions are covered). Engineer = Recording.
const ROLE_OVERRIDES = [
  ["rompediscoteka", ["Engineer", "Mixing"]],
  ["yasuriyamilet", ["Engineer", "Mixing", "Mastering", "Producer"]],
  ["techyasuri", ["Engineer"]],
  ["palclub", ["Engineer"]]
];
const withRoleOverrides = (c) => {
  const key = titleKey(c.track.title);
  const hit = ROLE_OVERRIDES.find(([prefix]) => key.startsWith(prefix));
  return hit ? { ...c, credits: hit[1].map((child) => ({ parent: "", child })) } : c;
};

// KHR!S João singles taken off the list (the Sol y Mar album tracks stay).
// Matched by exact title, so new releases aren't hidden by accident.
const HIDDEN_TITLES = new Set(
  ["Textin' Me", "Los Ignoro", "Sin Destino", "Milán", "Tsunami (Olvídalo)", "The World is a Stage", "FRIO", "Problemas", "Alkaline"].map(
    (t) => t.toLowerCase().replace(/[^a-z0-9]/g, "")
  )
);

const ROLE_LABELS = {
  Producer: "Producer",
  Mixing: "Mixing",
  Mastering: "Mastering",
  Engineer: "Recording",
  Composer: "Composer",
  Lyricist: "Lyricist",
  "Primary Artist": "Artist",
  "Featured Artist": "Featured",
  "Background Vocals": "Vocals",
};

const FILTERS = [
  { key: "all", label: "All", match: () => true },
  { key: "producer", label: "Producer", match: (r) => r.includes("Producer") },
  { key: "mixing", label: "Mix & Master", short: "Mixing", match: (r) => r.includes("Mixing") || r.includes("Mastering") },
  { key: "engineer", label: "Recording", match: (r) => r.includes("Engineer") },
  { key: "songwriter", label: "Songwriter", match: (r) => r.includes("Composer") || r.includes("Lyricist") },
  { key: "artist", label: "Artist", match: (r) => r.includes("Primary Artist") || r.includes("Featured Artist") },
  { key: "vocals", label: "Vocals", match: (r) => r.includes("Background Vocals") },
];

async function musoGet(path) {
  const res = await fetch(`${MUSO_API}${path}`, { headers: { "x-api-key": MUSO_KEY, accept: "application/json" } });
  if (!res.ok) throw new Error(`Muso ${res.status}`);
  return (await res.json()).data;
}

async function loadAllCredits() {
  const all = [];
  for (let page = 0; page < 10; page++) {
    const data = await musoGet(`/credits?limit=${PAGE_SIZE}&offset=${page * PAGE_SIZE}`);
    all.push(...(data.items || []));
    if (!data.items || !data.items.length || all.length >= data.totalCount) break;
  }
  return all;
}

const rolesOf = (c) => c.credits.map((r) => r.child);
const linkFor = (c) =>
  c.link ||
  (c.track.spotifyId ? `https://open.spotify.com/track/${c.track.spotifyId}` : `https://muso.ai/track/${c.track.id}`);

// Muso chart rankings, best (smallest "top %") first.
// Short names so the tags fit on two rows: "Mastering Engineers" -> "Mastering", "Producers" -> "Producer"
const shortChart = (name) => name.replace(/^(Mixing|Mastering) Engineers?$/i, "$1").replace(/s$/i, "");
// Lay tags out in exactly two rows
const twoRows = (n) => ({ gridTemplateColumns: `repeat(${Math.max(1, Math.ceil(n / 2))}, auto)`, justifyContent: "center" });
const rankLabel = (c) => `Top ${c.percentage}% ${shortChart(c.chartName)}`;

export default function MusoCredits() {
  const [credits, setCredits] = useState(null);
  const [profile, setProfile] = useState(null);
  const [charts, setCharts] = useState([]);
  const [failed, setFailed] = useState(false);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    let cancelled = false;
    Promise.all([
      loadAllCredits(),
      musoGet("").catch(() => null),
      musoGet("/charts").catch(() => []),
    ])
      .then(([items, prof, ch]) => {
        if (cancelled) return;
        items.sort((a, b) => (b.releaseDate || "").localeCompare(a.releaseDate || ""));
        items = items.filter((c) => !HIDDEN_TITLES.has(titleKey(c.track.title)));
        const onMuso = new Set(items.map((c) => titleKey(c.track.title)));
        setCredits(
          [...EXTRA_CREDITS.filter((c) => !onMuso.has(titleKey(c.track.title))), ...items.map(withRoleOverrides)].sort((a, b) =>
            (b.releaseDate || "").localeCompare(a.releaseDate || "")
          )
        );
        setProfile(prof);
        setCharts((ch || []).filter((c) => c.percentage).sort((a, b) => a.percentage - b.percentage));
      })
      .catch(() => !cancelled && setFailed(true));
    return () => {
      cancelled = true;
    };
  }, []);

  const counts = useMemo(() => {
    const out = {};
    for (const f of FILTERS) out[f.key] = (credits || []).filter((c) => f.match(rolesOf(c))).length;
    return out;
  }, [credits]);

  const filtered = useMemo(() => {
    const f = FILTERS.find((x) => x.key === filter);
    return (credits || []).filter((c) => f.match(rolesOf(c)));
  }, [credits, filter]);

  const visibleFilters = FILTERS.filter((f) => f.key === "all" || !credits || counts[f.key] > 0);

  const viewAll = (
    <a href={MUSO_PROFILE_URL} target="_blank" rel="noopener noreferrer" className="gw-muso-cta">
      View all credits on Muso.AI →
    </a>
  );

  if (failed) {
    return (
      <div className="gw-muso gw-muso--fallback">
        <p>Verified production, engineering, mixing and songwriting credits.</p>
        {viewAll}
      </div>
    );
  }

  return (
    <div className="gw-muso">
      <div className="gw-muso-stats">
        {STREAM_TOTALS.map((s) => (
          <div key={s.label}><span className="gw-muso-num">{s.value}</span><span className="gw-muso-label">{s.label} streams</span></div>
        ))}
        <div><span className="gw-muso-num">{profile?.creditCount ?? credits?.length ?? "—"}</span><span className="gw-muso-label">Verified credits</span></div>
        <div><span className="gw-muso-num">{profile?.collaboratorsCount ?? "—"}</span><span className="gw-muso-label">Collaborators</span></div>
        <div><span className="gw-muso-num">{credits ? counts.producer : "—"}</span><span className="gw-muso-label">Productions</span></div>
        <div><span className="gw-muso-num">{credits ? counts.mixing : "—"}</span><span className="gw-muso-label">Mixes &amp; masters</span></div>
      </div>

      {charts.length > 0 && (
        <div className="gw-muso-ranks" aria-label="Muso.AI chart rankings" style={twoRows(charts.length)}>
          {charts.map((c) => (
            <span key={c.chartName} className="gw-muso-rank" title={`#${c.position.toLocaleString()} on Muso.AI's ${c.chartName} chart`}>
              {rankLabel(c)}
            </span>
          ))}
        </div>
      )}

      <div className="gw-muso-filters" role="tablist" aria-label="Filter credits by role" style={twoRows(visibleFilters.length)}>
        {visibleFilters.map((f) => (
          <button
            key={f.key}
            type="button"
            role="tab"
            aria-selected={filter === f.key}
            className={`gw-muso-chip${filter === f.key ? " is-active" : ""}`}
            onClick={() => setFilter(f.key)}
          >
            {f.short ? <><span className="gw-muso-label-full">{f.label}</span><span className="gw-muso-label-short">{f.short}</span></> : f.label}
            {credits && <span className="gw-muso-chip-count">{counts[f.key]}</span>}
          </button>
        ))}
      </div>

      <div className="gw-muso-grid" aria-busy={!credits}>
        {!credits
          ? Array.from({ length: 6 }).map((_, i) => <div key={i} className="gw-muso-card gw-muso-card--loading" />)
          : filtered.map((c, i) => {
              const roles = Array.from(new Set(rolesOf(c).map((r) => ROLE_LABELS[r]).filter(Boolean)));
              const artists = c.artists.map((a) => a.name).join(", ");
              return (
                <a key={`${c.track.id}-${i}`} href={linkFor(c)} target="_blank" rel="noopener noreferrer" className="gw-muso-card" title={`${c.track.title} — ${artists}`}>
                  <div className="gw-muso-art">
                    {c.album.albumArt ? <img src={c.album.albumArt} alt={c.album.title || c.track.title} loading="lazy" /> : <span aria-hidden="true">♪</span>}
                  </div>
                  <div className="gw-muso-info">
                    <span className="gw-muso-title">{c.track.title}</span>
                    <span className="gw-muso-artists">{artists}</span>
                    <span className="gw-muso-roles">
                      {roles.map((r) => <span key={r} className="gw-muso-role">{r}</span>)}
                    </span>
                    {c.releaseDate && <span className="gw-muso-year">{c.releaseDate.slice(0, 4)}</span>}
                  </div>
                </a>
              );
            })}
      </div>

      <div className="gw-muso-actions">{viewAll}</div>
      <p className="gw-muso-source">Credits verified by Muso.AI</p>
    </div>
  );
}
