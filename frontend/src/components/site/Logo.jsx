const LOGO_SRC = `${process.env.PUBLIC_URL || ""}/cube-logo.png`;

const P = `${process.env.PUBLIC_URL || ""}`;

export const Logo = ({ className = "h-12 w-auto sm:h-14", light = false }) => (
  <img src={`${P}/${light ? "cube-logo-light.png" : "cube-logo.png"}`} alt="Cube Smart Building Group" className={className} width="759" height="230" />
);
