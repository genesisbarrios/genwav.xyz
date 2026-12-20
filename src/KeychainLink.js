// gen.wav keychain card: photo carousel with the Square checkout button underneath.
// Used on /OS and the release pages (Run Away, Pensé, Tu Calor).
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { Carousel } from "react-responsive-carousel";

export const KEYCHAIN_URL = "https://checkout.square.site/merchant/ML264P1ZJXQQ4/checkout/E24YXZFLAVGF2VXWQYLLOFFK";

// Add more photos here (files in public/) and they show up in the carousel.
const KEYCHAIN_IMAGES = ["/genwav-keychain.jpg"];

const imgStyle = { display: "block", width: "100%", aspectRatio: "4 / 5", objectFit: "cover", borderRadius: 10 };

const KeychainLink = ({ header, className = "", style }) => {
  const many = KEYCHAIN_IMAGES.length > 1;
  return (
    <div className={`card ${className}`} style={{ textAlign: "center", boxSizing: "border-box", ...style }}>
      {header && <div className="cardHeader" style={{ textAlign: "left" }}>{header}</div>}
      <div style={{ padding: "16px 16px 20px" }}>
        <div style={{ maxWidth: 260, margin: "0 auto" }}>
          <Carousel
            showThumbs={false}
            showStatus={false}
            showArrows={many}
            showIndicators={many}
            infiniteLoop={many}
            swipeable={many}
            emulateTouch={many}
          >
            {KEYCHAIN_IMAGES.map((src, i) => (
              <div key={i}>
                <img src={src} alt={`gen.wav keychain ${i + 1}`} style={imgStyle} />
              </div>
            ))}
          </Carousel>
        </div>
        <a href={KEYCHAIN_URL} target="_blank" rel="noopener noreferrer" style={{ display: "inline-block", marginTop: 20 }}>
          <button className="pre-save-button" style={{ marginLeft: 0, fontSize: "1rem", padding: "12px 24px", background: "#00BFFF", color: "white" }}>
            Get your gen.wav keychain
          </button>
        </a>
      </div>
    </div>
  );
};

export default KeychainLink;
