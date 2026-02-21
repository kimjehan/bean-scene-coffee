import { Logo } from "./Logo";
import { Link } from "./Link";
import { Button } from "./Button";
import { useEffect, useState } from "react";

export const Header = () => {
  const [scrollY, setScrollY] = useState(window.scrollY);

  function onChangeScroll() {
    setScrollY(window.scrollY);
  }

  useEffect(() => {
    window.addEventListener("scroll", onChangeScroll);
  }, []);

  return (
    <div
      className="fixed z-50 top-0 left-0 right-0 transition-all ease-out duration-300"
      style={{
        backgroundColor: scrollY > 72 ? "rgba(96,56,9,0.50)" : "transparent",
        backdropFilter: scrollY > 72 ? "blur(16px)" : "",
      }}
    >
      <header className="flex container mx-auto text-white justify-between items-center py-5">
        <Logo />
        <div className="flex gap-14 items-center">
          <Link>Home</Link>
          <Link>Menu</Link>
          <Link>About Us</Link>
          <Link>Contact Us</Link>
        </div>
        <div className="flex gap-9 items-center">
          <Link>Sign In</Link>
          <Button>Sign Up</Button>
        </div>
      </header>
    </div>
  );
};
