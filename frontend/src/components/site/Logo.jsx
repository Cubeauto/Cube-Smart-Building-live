const LOGO_SRC = `${process.env.PUBLIC_URL || ""}/cube-logo.png`;

export const Logo = ({ className = "h-12 w-auto sm:h-14" }) => (
  <img src={LOGO_SRC} alt="Cube Smart Building Group" className={className} width="759" height="230" />
);
