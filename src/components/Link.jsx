export const Link = ({ children, href, textSize = 18 }) => {
  return (
    <a
      className="text-white hover:underline cursor-pointer"
      href={href}
      style={{
        fontSize: `${textSize}px`,
      }}
    >
      {children}
    </a>
  );
};
