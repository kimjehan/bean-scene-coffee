export const Logo = ({ fontSize = 36 }) => {
  const size = `${fontSize}px`;

  return (
    <a
      href="/"
      style={{ fontSize: size }}
      className="font-logo cursor-pointer select-none"
    >
      Bean Scene
    </a>
  );
};
