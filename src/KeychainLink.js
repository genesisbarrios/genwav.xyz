// Square checkout for the gen.wav keychain, shown on the homepage and release pages.
export const KEYCHAIN_URL = "https://checkout.square.site/merchant/ML264P1ZJXQQ4/checkout/E24YXZFLAVGF2VXWQYLLOFFK";

const KeychainLink = ({ style }) => (
  <div style={{ textAlign: "center", margin: "3% auto 0", ...style }}>
    <a href={KEYCHAIN_URL} target="_blank" rel="noopener noreferrer">
      <button className="pre-save-button" style={{ marginLeft: 0, fontSize: "1rem", padding: "12px 24px" }}>
        Get your gen.wav keychain
      </button>
    </a>
  </div>
);

export default KeychainLink;
