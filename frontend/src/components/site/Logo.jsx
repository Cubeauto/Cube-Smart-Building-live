const LOGO_SRC = `${process.env.PUBLIC_URL || ""}/cube-logo.png`;

export const Logo = ({ className = "h-10 w-auto" }) => (
  <img src={LOGO_SRC} alt="Cube Smart Building" className={className} width="216" height="81" />
);
