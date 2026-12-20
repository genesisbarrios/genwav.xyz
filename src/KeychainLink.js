// gen.wav keychain card: product photo with the Square checkout button underneath.
// Used on /OS and the release pages (Run Away, Pensé, Tu Calor).
export const KEYCHAIN_URL = "https://checkout.square.site/merchant/ML264P1ZJXQQ4/checkout/E24YXZFLAVGF2VXWQYLLOFFK";

const KeychainLink = ({ header, className = "", style }) => (
  <div className={`card ${className}`} style={{ textAlign: "center", boxSizing: "border-box", ...style }}>
    {header && <div className="cardHeader" style={{ textAlign: "left" }}>{header}</div>}
    <div style={{ padding: "16px 16px 20px" }}>
      <a href={KEYCHAIN_URL} target="_blank" rel="noopener noreferrer">
        <img
          src="/genwav-keychain.jpg"
          alt="gen.wav keychain"
          style={{ display: "block", width: "100%", maxWidth: 260, aspectRatio: "4 / 5", objectFit: "cover", borderRadius: 10, margin: "0 auto" }}
        />
      </a>
      <a href={KEYCHAIN_URL} target="_blank" rel="noopener noreferrer" style={{ display: "inline-block", marginTop: 20 }}>
        <button className="pre-save-button" style={{ marginLeft: 0, fontSize: "1rem", padding: "12px 24px" }}>
          Get your gen.wav keychain
        </button>
      </a>
    </div>
  </div>
);

export default KeychainLink;
