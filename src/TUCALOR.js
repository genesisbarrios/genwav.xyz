import { useEffect } from "react";
import './styles.css'
import Grid from '@material-ui/core/Grid'
import MetaTags from 'react-meta-tags';
import { trackReleasePageView } from "./MetaPixel";
import { AppleLogo, DiscordLogo, InstagramLogo, SoundcloudLogo, SpotifyLogo, TiktokLogo, TwitterLogo, YoutubeLogo } from "@phosphor-icons/react";
import MusoLogo from "./MusoLogo";
import KeychainLink from "./KeychainLink";

const TUCALOR = () => {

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
            <title>Tu Calor | gen.wav</title>
            <meta id="meta-description" name="description" content="Pre-save Tu Calor by gen.wav & Qil" />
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
        .tc-card { width: 100% !important; margin: 0 auto; box-sizing: border-box; }
        .tc-card iframe { display: block; height: 400px; }
        .tc-socials { padding-top: 1vh !important; padding-bottom: 2vh !important; }
        /* Keychain: centered under everything on desktop, under the form on mobile */
        .tc-kc-side { display: none; }
        /* Mobile: same sizing as before, stacked */
        @media (max-width: 768px) {
          .tc-main { flex-direction: column; gap: 0; padding: 0; min-height: 0; }
          .tc-cover { width: 30%; max-width: 30%; margin: 2% 0; aspect-ratio: auto; }
          .tc-side { width: 80%; }
          .tc-title { margin: 0 0 2%; font-size: 1em; }
          .tc-card iframe { height: 440px; }
          .tc-socials { padding-top: 2% !important; padding-bottom: 5% !important; }
          .tc-kc-side { display: block; }
          .tc-kc-below { display: none; }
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
        <h3 className="tc-title">Tu Calor - <a href="https://www.instagram.com/gen.wav/" target="_blank" rel="noopener noreferrer" style={{color:"inherit"}}>gen.wav</a> & <a href="https://www.instagram.com/qillionaire_/" target="_blank" rel="noopener noreferrer" style={{color:"inherit"}}>Qil</a></h3>
        <div className="card tc-card">
          <div className="cardHeader">
            <iframe src="https://influanto.com/embed/newsletter/gen.wav" width="100%" style={{border:"none", maxWidth:"100%"}} title="Pre-save Tu Calor"></iframe>
          </div>
        </div>
        <KeychainLink className="tc-kc-side" style={{ width: "100%", margin: "16px auto 0" }} />
      </div>
    </div>

      <KeychainLink className="tc-kc-below" style={{ width: "min(420px, 40vw)", margin: "0 auto" }} />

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
