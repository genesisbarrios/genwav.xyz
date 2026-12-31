
import { useState } from "react";
import { Key, ReactChild, ReactFragment, ReactPortal, useCallback, useEffect, useMemo, useLayoutEffect } from 'react';
import { useNavigate } from "react-router-dom";
import './styles.css'
import Grid from '@material-ui/core/Grid'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCheckCircle, faWallet } from '@fortawesome/free-solid-svg-icons'
import { MenuList, MenuListItem, Separator, styleReset, Window, WindowHeader, WindowContent, Frame, Button } from 'react95';
import { createGlobalStyle, ThemeProvider } from 'styled-components';
import { Alert, SliderThumb } from "@material-ui/core";
import '@react95/icons/icons.css';
import "react-responsive-carousel/lib/styles/carousel.min.css"; // requires a loader
import {Card, CardMedia, CardActionArea, CardContent, Typography, div, Paper} from "@material-ui/core";
import { Carousel } from 'react-responsive-carousel';
/* Pick a theme of your choice */
import brick from 'react95/dist/themes/brick';
import blue from 'react95/dist/themes/blue';
import original from 'react95/dist/themes/original';
import millenium from 'react95/dist/themes/millenium';
import vaporTeal from 'react95/dist/themes/vaporTeal';
import modernDark from 'react95/dist/themes/modernDark';
import azureOrange from 'react95/dist/themes/azureOrange';
import denim from 'react95/dist/themes/denim';
import coldGray from 'react95/dist/themes/coldGray';
import matrix from 'react95/dist/themes/matrix';
import rainyDay from 'react95/dist/themes/rainyDay';
import aiee from 'react95/dist/themes/aiee';
import slate from 'react95/dist/themes/slate';
import shelbiTeal from 'react95/dist/themes/shelbiTeal';
import MetaTags from 'react-meta-tags';
import { Avatar } from "react95";
import React from "react";
import { Mail, Mail2, CdMusic, cdMusicData, MediaVideo, mediaVideoData, Mic } from '@react95/icons';
import { GlobeSimple, InstagramLogo, TwitterLogo, TiktokLogo, SoundcloudLogo, DiscordLogo, SpotifyLogo, AppleLogo, YoutubeLogo, GithubLogo, AmazonLogo, TidalLogo  } from "@phosphor-icons/react";
import axios from "axios"; 

import MusoLogo from "./MusoLogo";
// export const metadata { 
//   title: 'DALE MAMI',
//   description: 'DALE MAMI - KHR!S Joao, gen.wav, Nick Garcia, El Igor',
//   openGraph: {
//     title: 'DALE MAMI - KHR!S Joao, gen.wav, Nick Garcia, El Igor',
//     description: 'DALE MAMI - KHR!S Joao, gen.wav, Nick Garcia, El Igor',
//     images: ['DALE-MAMI-COVER-ARTWORK.jpg'], // Path to your image
//   },
// };

const RELEASES = (props) => {
  const [message, setMessage] = useState("");
  const [alert, setAlert] = useState("");

  useEffect(() => {
    
    //hide elements
    if(document){
      const welcomeBox = document.getElementById("welcomeBox");
      welcomeBox.style.display = "none";
    }
  }, []);

  useEffect(() => {
    
  }, );

  function handleOpenDialog(){
    //<a href="https://www.beatstars.com/genwav/sound-kits/179946" target="_blank" style={{textDecoration:"none", cursor:"pointer"}}></a>
    if(document){
      const dialog = document.querySelector("dialog")
      dialog.showModal();
    }
  }

  function handleCloseSignUp() {
    if(document){
      const dialog = document.querySelector("dialog")
      dialog.close();
    }
  }

 
  const pdfUrl = 'https://www.dropbox.com/scl/fi/fqwizf2o29pknnfhkxwgz/ELECTRONIC-PRESS-KIT-2.pdf?rlkey=ytaf41lgcv6fte2cgxypn78u6&dl=0';
  
  return(
    <div id="NEW">
      <div class="wrapper">
          <MetaTags>
            <title>Music by gen.wav</title>
            <meta id="meta-description" name="description" content="Music by gen.wav" />
            <meta id="og-title" property="og:title" content="Music by gen.wav" />
            <meta id="og-image" property="og:image" content="https://genwav.xyz/logo.png" />
          </MetaTags>
        </div>
    <div style={{ textAlign: "center" }}>
      <div id="NEWImageDiv" style={{padding:"1% 0"}}>
       <h3>RELEASES</h3>
      </div>

      <Grid className="linksContainer" container style={{maxWidth: "35%", margin:"0 auto", paddingTop:"2%", paddingBottom:"1%"}}>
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
    
      <Grid className="linksContainer releasesGridContainer" container style={{maxWidth: "35%", margin:"0 auto", paddingTop:"2%", paddingBottom:"5%"}}>
        <Grid item xs={12} sm={12}>
          <div className="releasesGrid">
            {/* Add your next card here */}

            <Card style={{marginBottom:"2%"}}>
              <CardActionArea href="https://genwav.xyz/TUCALOR">
                <CardMedia
                  component="img"
                  alt="Tu Calor Artwork"
                  height="250"
                  image="https://genwav.xyz/TUCALOR/tucalorart.jpg"
                  title="Tu Calor"
                />
                <CardContent style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: "white", backgroundColor: "rgba(0, 0, 0, 0.5)" }}>
                  <Typography variant="h6" component="h6">
                  Tu Calor (Mi Salvación) - gen.wav & Qil
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>

            <Card style={{marginBottom:"2%"}}>
              <CardActionArea href="https://genwav.xyz/PENSE">
                <CardMedia
                  component="img"
                  alt="Pensé Artwork"
                  height="250"
                  image="/pense.jpg"
                  title="Pensé"
                />
                <CardContent style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: "white", backgroundColor: "rgba(0, 0, 0, 0.5)" }}>
                  <Typography variant="h6" component="h6">
                  Pensé - gen.wav
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>

            <Card style={{marginBottom:"2%"}}>
              <CardActionArea href="https://genwav.xyz/RUNAWAY">
                <CardMedia
                  component="img"
                  alt="Run Away Artwork"
                  height="250"
                  image="https://genwav.xyz/RUNAWAY/runawayart.jpg"
                  title="Run Away"
                />
                <CardContent style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: "white", backgroundColor: "rgba(0, 0, 0, 0.5)" }}>
                  <Typography variant="h6" component="h6">
                  Run Away - gen.wav
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>

            <Card style={{marginBottom:"2%"}}>
              <CardActionArea href="https://genwav.xyz/KEEPGRINDING">
                <CardMedia
                  component="img"
                  alt="KEEP GRINDING Artwork"
                  height="250"
                  image="https://genwav.xyz/KEEPGRINDING/keepgrindingart.jpg"
                  title="KEEP GRINDING"
                />
                <CardContent style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: "white", backgroundColor: "rgba(0, 0, 0, 0.5)" }}>
                  <Typography variant="h6" component="h6">
                  KEEP GRINDIN (SYRE) - gen.wav
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>

            <Card style={{marginBottom:"2%"}}>
              <CardActionArea href="https://genwav.xyz/WORLD">
                <CardMedia
                  component="img"
                  alt="The World is a Stage Artwork"
                  height="250"
                  image="https://genwav.xyz/WORLD/WORLD8.JPG"
                  title="WORLD IS A STAGE"
                />
                <CardContent style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: "white", backgroundColor: "rgba(0, 0, 0, 0.5)" }}>
                  <Typography variant="h6" component="h6">
                  The World is a Stage - gen.wav, KHR!S João
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>
            
            <Card style={{marginBottom:"2%"}}>
              <CardActionArea href="https://genwav.xyz/MATRIX">
                <CardMedia
                  component="img"
                  alt="THE MATRIX Artwork"
                  height="250"
                  image="https://genwav.xyz/RENACI.jpg"
                  title="MATRIX"
                />
                <CardContent style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: "white", backgroundColor: "rgba(0, 0, 0, 0.5)" }}>
                  <Typography variant="h6" component="h6">
                  THE MATRIX - gen.wav
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>
   
             <Card style={{marginBottom:"2%"}}>
              <CardActionArea href="https://genwav.xyz/UP">
                <CardMedia
                  component="img"
                  alt="UP Artwork"
                  height="250"
                  image="https://genwav.xyz/UPCoverArt.jpg"
                  title="UP"
                />
                <CardContent style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: "white", backgroundColor: "rgba(0, 0, 0, 0.5)" }}>
                  <Typography variant="h6" component="h6">
                  UP - gen.wav
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>
   
            <Card style={{marginBottom:"2%"}}>
              <CardActionArea href="https://genwav.xyz/TURO">
                <CardMedia
                  component="img"
                  alt="TURO Artwork"
                  height="250"
                  image="https://genwav.xyz/TuroArt.jpg"
                  title="TURO"
                />
                <CardContent style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: "white", backgroundColor: "rgba(0, 0, 0, 0.5)" }}>
                  <Typography variant="h6" component="h6">
                  TURO - gen.wav
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>

              <Card style={{marginBottom:"2%"}}>
              <CardActionArea href="https://genwav.xyz/22">
                <CardMedia
                  component="img"
                  alt="22 Artwork"
                  height="250"
                  image="https://genwav.xyz/22art.png"
                  title="22"
                />
                <CardContent style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: "white", backgroundColor: "rgba(0, 0, 0, 0.5)" }}>
                  <Typography variant="h6" component="h6">
                  22 - gen.wav, Cuee
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>

            <Card style={{marginBottom:"2%"}}>
              <CardActionArea href="https://genwav.xyz/27">
                <CardMedia
                  component="img"
                  alt="27 Artwork"
                  height="250"
                  image="https://genwav.xyz/27art.jpg"
                  title="27"
                />
                <CardContent style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: "white", backgroundColor: "rgba(0, 0, 0, 0.5)" }}>
                  <Typography variant="h6" component="h6">
                  27 - gen.wav
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>
            
            <Card style={{marginBottom:"2%"}}>
              <CardActionArea href="https://genwav.xyz/ORIGINAL">
                <CardMedia
                  component="img"
                  alt="Original Artwork"
                  height="250"
                  image="https://genwav.xyz/ORIGINAL.jpeg"
                  title="ORIGINAL"
                />
                <CardContent style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: "white", backgroundColor: "rgba(0, 0, 0, 0.5)" }}>
                  <Typography variant="h6" component="h6">
                  ORIGINAL - Kiento. O, gen.wav
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>

            <Card style={{marginBottom:"2%"}}>
              <CardActionArea href="https://genwav.xyz/TRIPPIN">
                <CardMedia
                  component="img"
                  alt="TRIPPIN ALBUM ART"
                  height="250"
                  image="https://genwav.xyz/TRIPPIN.JPG"
                  title="TRIPPIN"
                />
                <CardContent style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: "white", backgroundColor: "rgba(0, 0, 0, 0.5)" }}>
                  <Typography variant="h6" component="h6">
                  TRIPPIN - SRI, gen.wav
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>

            <Card style={{marginBottom:"2%"}}>
              <CardActionArea href="https://genwav.xyz/HIKING">
                <CardMedia
                  component="img"
                  alt="HIKING ALBUM ART"
                  height="250"
                  image="https://dl.dropboxusercontent.com/s/5mk5qbo4su7b69y3m3wyg/HIKING.png?rlkey=60ohqe8ivpuvzro66xrlfyc6u&st=yhv64yog&dl=0"
                  title="HIKING"
                />
                <CardContent style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: "white", backgroundColor: "rgba(0, 0, 0, 0.5)" }}>
                  <Typography variant="h6" component="h6">
                    Hiking Por Mi Mente - Kiento. O x gen.wav 
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>

            <Card style={{marginBottom:"2%"}}>
              <CardActionArea href="https://genwav.xyz/DALEMAMI">
                <CardMedia
                  component="img"
                  alt="DALE MAMI ALBUM ART"
                  height="250"
                  image="https://genwav.xyz/DALE-MAMI-COVER-ARTWORK.jpg"
                  title="DALE MAMI"
                />
                <CardContent style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: "white", backgroundColor: "rgba(0, 0, 0, 0.5)" }}>
                  <Typography variant="h6" component="h6">
                    DALE MAMI - KHR!S João, gen.wav, Nick Garcia, El Igor
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>

            <Card style={{marginBottom:"2%"}}>
              <CardActionArea href="https://genwav.xyz/AFTERALL">
                <CardMedia
                  component="img"
                  alt="After All ALBUM ART"
                  height="250"
                  image="https://genwav.xyz/AFTERALLART.png"
                  title="After All"
                />
                <CardContent style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: "white", backgroundColor: "rgba(0, 0, 0, 0.5)" }}>
                  <Typography variant="h6" component="h6">
                    After All - GrimeGrrrl, gen.wav
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>

            <Card style={{marginBottom:"2%"}}>
              <CardActionArea href="https://genwav.xyz/GENESIS">
                <CardMedia
                  component="img"
                  alt="GENESIS ALBUM ART"
                  height="250"
                  image="https://genwav.xyz/GEN_COVER_2500.jpg"
                  title="GENESIS"
                />
                <CardContent style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: "white", backgroundColor: "rgba(0, 0, 0, 0.5)" }}>
                  <Typography variant="h6" component="h6">
                    GENESIS - gen.wav's Debut Album featuring various Artists
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>

            <Card style={{marginBottom:"2%"}}>
              <CardActionArea href="https://genwav.xyz/CACHUMBAMBE">
                <CardMedia
                  component="img"
                  alt="Cachumbambé ALBUM ART"
                  height="250"
                  image="/GENESIS/CachumbambeAni.gif"
                  title="Cachumbambé"
                />
                <CardContent style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: "white", backgroundColor: "rgba(0, 0, 0, 0.5)" }}>
                  <Typography variant="h6" component="h6">
                    Cachumbambé - El Igor, gen.wav
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>

            <Card style={{marginBottom:"2%"}}>
              <CardActionArea href="https://genwav.xyz/SINDESTINO">
                <CardMedia
                  component="img"
                  alt="Sin Destino ALBUM ART"
                  height="250"
                  image="https://genwav.xyz/sindestinoart.png"
                  title="Sin Destino"
                />
                <CardContent style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: "white", backgroundColor: "rgba(0, 0, 0, 0.5)" }}>
                  <Typography variant="h6" component="h6">
                    Sin Destino - KHR!S João x gen.wav
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>

            <Card style={{marginBottom:"2%"}}>
              <CardActionArea href="https://ffm.to/ynet">
                <CardMedia
                  component="img"
                  alt="Ya no estoy triste :) ALBUM ART"
                  height="250"
                  image="https://genwav.xyz/YNETCOVER.png"
                  title="Ya no estoy triste :)"
                />
                <CardContent style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: "white", backgroundColor: "rgba(0, 0, 0, 0.5)" }}>
                  <Typography variant="h6" component="h6">
                  Ya no estoy triste :) - Alex Paul x gen.wav
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>

            <Card style={{marginBottom:"2%"}}>
              <CardActionArea href="https://Venice.lnk.to/todavia">
                <CardMedia
                  component="img"
                  alt="TODAVIA ALBUM ART"
                  height="250"
                  image="https://genwav.xyz/TODAVIAART.jpg"
                  title="TODAVIA"
                />
                <CardContent style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: "white", backgroundColor: "rgba(0, 0, 0, 0.5)" }}>
                  <Typography variant="h6" component="h6">
                    TODAVIA - gen.wav x Kiento. O
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>

            <Card style={{marginBottom:"2%"}}>
              <CardActionArea href="https://genwav.xyz/NMLQ">
                <CardMedia
                  component="img"
                  alt="NMLQ ALBUM ART"
                  height="250"
                  image="/nmlq.jpg"
                  title="NMLQ"
                />
                <CardContent style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: "white", backgroundColor: "rgba(0, 0, 0, 0.5)" }}>
                  <Typography variant="h6" component="h6">
                    NMLQ - gen.wav
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>

            <Card style={{marginBottom:"2%"}}>
              <CardActionArea href="https://genwav.xyz/SOLTERO">
                <CardMedia
                  component="img"
                  alt="Soltero ALBUM ART"
                  height="250"
                  image="/soltero.jpg"
                  title="Soltero"
                />
                <CardContent style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: "white", backgroundColor: "rgba(0, 0, 0, 0.5)" }}>
                  <Typography variant="h6" component="h6">
                    Soltero - gen.wav, El Igor
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>

            <Card style={{marginBottom:"2%"}}>
              <CardActionArea href="https://genwav.xyz/LAPLAYA">
                <CardMedia
                  component="img"
                  alt="La Playa ALBUM ART"
                  height="250"
                  image="/laplaya.jpg"
                  title="La Playa"
                />
                <CardContent style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: "white", backgroundColor: "rgba(0, 0, 0, 0.5)" }}>
                  <Typography variant="h6" component="h6">
                    La Playa - gen.wav
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>

            <Card style={{marginBottom:"2%"}}>
              <CardActionArea href="https://genwav.xyz/SMS">
                <CardMedia
                  component="img"
                  alt="SMS ALBUM ART"
                  height="250"
                  image="/sms.jpg"
                  title="SMS"
                />
                <CardContent style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: "white", backgroundColor: "rgba(0, 0, 0, 0.5)" }}>
                  <Typography variant="h6" component="h6">
                    SMS - gen.wav
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>

            <Card style={{marginBottom:"2%"}}>
              <CardActionArea href="https://genwav.xyz/AGAIN">
                <CardMedia
                  component="img"
                  alt="Again ALBUM ART"
                  height="250"
                  image="/again.jpg"
                  title="Again"
                />
                <CardContent style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: "white", backgroundColor: "rgba(0, 0, 0, 0.5)" }}>
                  <Typography variant="h6" component="h6">
                    Again - gen.wav
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>

            <Card style={{marginBottom:"2%"}}>
              <CardActionArea href="https://genwav.xyz/CAMBIE">
                <CardMedia
                  component="img"
                  alt="Cambié ALBUM ART"
                  height="250"
                  image="/cambie.jpg"
                  title="Cambié"
                />
                <CardContent style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: "white", backgroundColor: "rgba(0, 0, 0, 0.5)" }}>
                  <Typography variant="h6" component="h6">
                    Cambié - gen.wav
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>

          </div>
        </Grid>
      </Grid>
    </div>

      
      </div>
    );
        
};

export default RELEASES;
