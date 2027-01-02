import { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import './styles.css'
import Grid from '@material-ui/core/Grid'
import MetaTags from 'react-meta-tags';
import { trackReleasePageView, trackStreamingClick } from "./MetaPixel";
import { AmazonLogo, AppleLogo, DiscordLogo, InstagramLogo, SoundcloudLogo, SpotifyLogo, TidalLogo, TiktokLogo, TwitterLogo, YoutubeLogo } from "@phosphor-icons/react";
import MusoLogo from "./MusoLogo";
import KeychainLink from "./KeychainLink";

// same sizing as the other release pages (e.g. Pensé): 50px wide, never stretched
const imgLogo = (src) => () => <img className="logoSize" src={src} width={50} alt="" style={{ marginRight: "5px", display: "inline-block" }} />;

// Tu Calor (Mi Salvación) on every platform it's out on
const LINKS = [
  { name: "Spotify", color: "#1DD15E", Icon: SpotifyLogo, href: "https://open.spotify.com/track/1wqrxupAJiss5IFloNqlzA" },
  { name: "Apple", color: "#FA4C64", Icon: AppleLogo, href: "https://music.apple.com/us/album/tu-calor-mi-salvaci%C3%B3n/6849504982?i=6849504983" },
  { name: "YouTube", color: "red", Icon: YoutubeLogo, href: "https://www.youtube.com/watch?v=XEmz1N_giY4" },
  { name: "Tidal", color: "white", Icon: TidalLogo, href: "https://listen.tidal.com/track/589253616" },
  { name: "SoundCloud", color: "orange", Icon: SoundcloudLogo, href: "https://soundcloud.com/genwav/tu-calor-mi-salvacion" },
  { name: "Deezer", color: "#A238FF", Icon: imgLogo("/deezer.png"), href: "https://www.deezer.com/track/4489019972" },
  { name: "Pandora", color: "#00A0EE", Icon: imgLogo("/pandora.png"), href: "https://www.pandora.com/TR:220480213" },
  { name: "Amazon", color: "#FF7000", Icon: AmazonLogo, track: "Amazon Music", href: "https://music.amazon.com/albums/B0HWXR725H?trackAsin=B0HWXVF6K4" },
];

// Tu Calor shoot (photos: @imake305music), in display order; 13 and 14 are Qil
const SHOOT = [2, 14, 1, 13, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((n) => `/TUCALOR/shoot/tucalor${n}.jpg`);

// The music video premieres Jan 2, 2027 at 11:45am New York time; hidden until then.
const VIDEO_ID = "j5CqTleaaw8";
const VIDEO_LIVE_AT = Date.parse("2027-01-02T11:45:00-05:00");

const TUCALOR = () => {
  const [videoLive, setVideoLive] = useState(() => Date.now() >= VIDEO_LIVE_AT);
  // Pages already open when it goes live show it without a refresh
  useEffect(() => {
    if (videoLive) return;
    const ms = VIDEO_LIVE_AT - Date.now();
    if (ms <= 0) { setVideoLive(true); return; }
    const t = setTimeout(() => setVideoLive(true), Math.min(ms, 2147483647));
    return () => clearTimeout(t);
  }, [videoLive]);

  const [emblaRef] = useEmblaCarousel({ loop: true, align: "center", containScroll: "trimSnaps" });

  useEffect(() => {
    //hide elements
    if(document){
      const welcomeBox = document.getElementById("welcomeBox");
      if (welcomeBox) welcomeBox.style.display = "none";
    }
  }, []);

  useEffect(() => {
    // Track when Tu Calor page is viewed
    trackReleasePageView('Tu Calor');
  }, []);

  return(
    <div id="NEW">
      <div class="wrapper">
          <MetaTags>
            <title>Tu Calor (Mi Salvación) | gen.wav</title>
            <meta id="meta-description" name="description" content="Stream Tu Calor (Mi Salvación) by gen.wav & Qil" />
            <meta id="og-title" property="og:title" content="Tu Calor - gen.wav & Qil" />
            <meta id="og-image" property="og:image" content="https://genwav.xyz/og/TUCALOR.jpg" />
          </MetaTags>
        </div>
    <style>
      {`
        /* Everything (cover, title, form, socials) fits in one screen */
        .tc-main {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 4vw;
          padding: 2vh 4vw 0;
          box-sizing: border-box;
          min-height: calc(100svh - 64px - 70px);
        }
        .tc-cover {
          display: block;
          width: min(40vw, calc(100svh - 200px), 520px);
          height: auto;
          aspect-ratio: 1 / 1;
          object-fit: cover;
          border-radius: 15px;
        }
        .tc-side { width: min(420px, 40vw); text-align: center; }
        .tc-title { margin: 0 0 12px; font-weight: 600; }
        .tc-links { display: flex; flex-direction: column; gap: 6px; }
        .tc-link { display: flex; align-items: center; justify-content: space-between; padding: 4px 6px; }
        .tc-link__name { display: flex; align-items: center; font-weight: 600; }
        .tc-link .logoSize { width: 50px; height: 50px; object-fit: contain; flex-shrink: 0; }
        .tc-socials { padding-top: 1vh !important; padding-bottom: 2vh !important; }
        .tc-shoot { margin: 32px auto 4px; }
        .tc-shoot .embla__slide__img { height: 420px; }
        .tc-credit { text-align: center; font-size: 0.8em; opacity: 0.6; margin: 0 0 24px; }
        .tc-credit a { color: inherit; }
        .tc-kc { width: min(420px, 40vw); margin: 0 auto; }
        /* Mobile: same sizing as before, stacked */
        @media (max-width: 768px) {
          /* cover, title and links fill one screen under the header */
          /* the title and links are exactly as wide as the cover */
          .tc-main { --tc-w: min(54vw, 34svh); flex-direction: column; justify-content: center; gap: 0; padding: 8px 0; min-height: calc(100svh - var(--tc-header, 64px)); }
          .tc-cover { width: var(--tc-w); max-width: none; margin: 0; aspect-ratio: 1 / 1; }
          .tc-side { width: var(--tc-w); margin-bottom: 0; }
          .tc-title { margin: 3svh 0; font-size: 1em; }
          .tc-links { gap: 0; }
          .tc-link { padding: 1px 0; }
          .tc-link__name { font-size: 0.9em; min-width: 0; }
          .tc-link .pre-save-button { margin-left: 6px; }
          .tc-socials { padding-top: 2% !important; padding-bottom: 5% !important; }
          .tc-shoot .embla__slide__img { height: 200px; }
          .tc-link .logoSize { width: 25px; height: 32px; }
          .tc-kc { width: 80%; }
        }
      `}
    </style>
    <div className="tc-main">
      <img
        className="tc-cover"
        src="/TUCALOR/tucalorart.jpg"
        alt="Tu Calor by gen.wav & Qil cover art"
      />
      <div className="tc-side">
        <h3 className="tc-title">Tu Calor (Mi Salvación) - <a href="https://www.instagram.com/gen.wav/" target="_blank" rel="noopener noreferrer" style={{color:"inherit"}}>gen.wav</a> & <a href="https://www.instagram.com/qillionaire_/" target="_blank" rel="noopener noreferrer" style={{color:"inherit"}}>Qil</a></h3>
        <div className="tc-links">
          {LINKS.map(({ name, color, Icon, href, track }) => (
            <div key={name} className="tc-link">
              <span className="tc-link__name" style={{ color }}>
                <Icon className="logoSize" size={50} style={{ color, marginRight: "5px" }} />
                {name}
              </span>
              <a target="_blank" rel="noopener noreferrer" href={href} onClick={() => trackStreamingClick('TU CALOR', track || name)}>
                <button className="pre-save-button">Stream</button>
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>

      {videoLive && (
        <div className="release-media">
          <iframe id="NEWVideo" style={{display:"block", margin:"0 auto 3%", maxWidth:"100%"}} width="50%" height="415" src={`https://www.youtube.com/embed/${VIDEO_ID}`} title="Tu Calor (Mi Salvación) - gen.wav & Qil Official Music Video" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>

          <div className="aboutNEW" style={{marginBottom:"3%"}}>
            <h2>Credits</h2>
            <h4>Tu Calor (Mi Salvación)</h4>
            <p>By <a href="https://www.instagram.com/gen.wav/" target="_blank" rel="noopener noreferrer">gen.wav</a> &amp; <a href="https://www.instagram.com/qillionaire_/" target="_blank" rel="noopener noreferrer">Qil</a></p>
            <p>Photos by <a href="https://www.instagram.com/imake305music/" target="_blank" rel="noopener noreferrer">@imake305music</a></p>
          </div>
        </div>
      )}

      <div className="embla tc-shoot" ref={emblaRef}>
        <div className="embla__container">
          {SHOOT.map((src, i) => (
            <div className="embla__slide" key={src}>
              <img src={src} alt={`Tu Calor shoot ${i + 1}`} className="embla__slide__img" loading={i < 3 ? "eager" : "lazy"} />
            </div>
          ))}
        </div>
      </div>
      <p className="tc-credit">📸 <a href="https://www.instagram.com/imake305music/" target="_blank" rel="noopener noreferrer">@imake305music</a></p>

      <KeychainLink className="tc-kc" />

      <Grid className="linksContainer tc-socials" container spacing={3} style={{maxWidth: "35%", margin:"0 auto"}}>
        <Grid item xs={12} sm={12}>
          <div id="socials" style={{paddingTop:"10px", display:"flex", justifyContent:"space-between"}}>
                <div style={{display:"inline"}}>
                  <a target="_blank" href="http://instagram.com/gen.wav" style={{textDecoration:"none"}}>
                    <InstagramLogo style={{color: 'purple'}} size={20}></InstagramLogo>
                  </a>
                </div>
                <div style={{display:"inline"}}>
                  <a target="_blank" href="http://twitter.com/gendotwav" style={{textDecoration:"none"}}>
                    <TwitterLogo style={{color: '#A6CAF0'}} size={20}></TwitterLogo>
                  </a>
                </div>
                <div style={{display:"inline"}}>
                  <a target="_blank" href="http://tiktok.com/gen.wav" style={{textDecoration:"none"}}>
                    <TiktokLogo style={{color: 'pink'}} size={20}></TiktokLogo>
                  </a>
                </div>
                <div style={{display:"inline"}}>
                  <a target="_blank" href="https://soundcloud.com/genwav" style={{textDecoration:"none"}}>
                    <SoundcloudLogo style={{color: 'orange'}} size={20}></SoundcloudLogo>
                  </a>
                </div>
                <div style={{display:"inline"}}>
                  <a target="_blank" href="https://www.youtube.com/@genwav" style={{textDecoration:"none"}}>
                    <YoutubeLogo style={{color: 'red'}} size={20}></YoutubeLogo>
                  </a>
                </div>
                <div style={{display:"inline"}}>
                  <a target="_blank" href="https://open.spotify.com/artist/3YihJDU9YETUNDWO6pDuQG?si=VmY6439rRLS5mw8uC0nHYg" style={{textDecoration:"none"}}>
                    <SpotifyLogo style={{color: 'green'}} size={20}></SpotifyLogo>
                  </a>
                </div>
                <div style={{display:"inline"}}>
                  <a target="_blank" href="https://music.apple.com/us/artist/genesis-barrios/1194186719" style={{textDecoration:"none"}}>
                    <AppleLogo style={{color: 'pink'}} size={20}></AppleLogo>
                  </a>
                </div>
                <div style={{display:"inline"}}>
                  <a target="_blank" href="https://discord.com/invite/2MdNjbHnBR" style={{textDecoration:"none"}}>
                    <DiscordLogo style={{color: 'purple'}} size={20}></DiscordLogo>
                  </a>
                </div>
                <div style={{display:"inline"}}>
                  <a target="_blank" rel="noopener noreferrer" href="https://muso.ai/s/p7ddm92Wh1k1Hja5tOkIcZ2" style={{textDecoration:"none"}} aria-label="Muso">
                    <MusoLogo style={{color: 'white'}} size={20}></MusoLogo>
                  </a>
                </div>
              </div>
            </Grid>
          </Grid>
      </div>
    );

};

export default TUCALOR;
