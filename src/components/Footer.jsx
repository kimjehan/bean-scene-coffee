import { Logo } from "./Logo";
import { Link } from "./Link";

export const Footer = () => {
  return (
    <footer className="relative">
      <div className="absolute inset-0 z-10">
        <img
          src="assets/images/footer/footer-bg.png"
          className="size-full object-cover"
        />
      </div>
      <div className="relative z-20 container mx-auto flex justify-between text-white pt-40 pb-20">
        <div className="w-[380px] space-y-5">
          <div>
            <Logo />
          </div>
          <div className="flex flex-col text-2">
            <p>
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry's standard dummy text
              ever since the 1500s, when an unknown printer took a galley of
              type and scrambled it to make a type specimen book.
            </p>
          </div>
          <div className="flex w-[156px] gap-5">
            <Link>
              <img src="assets/icons/facebook.png" alt="" />
            </Link>
            <Link>
              <img src="assets/icons/insta.png" alt="" />
            </Link>
            <Link>
              <img src="assets/icons/youtube.png" alt="" />
            </Link>
            <Link>
              <img src="assets/icons/twith.png" alt="" />
            </Link>
          </div>
        </div>
        <div className="text-lg flex flex-col gap-14">
          <div className="text-[26px] font-bold">
            <h1>About</h1>
          </div>
          <div className="flex flex-col gap-4">
            <Link href="#">Menu</Link>
            <Link href="#">Features</Link>
            <Link href="#">News & Blogs</Link>
            <Link href="#">Help & Supports</Link>
          </div>
        </div>
        <div className="text-lg flex flex-col gap-14">
          <div className="text-[26px] font-bold">
            <h1>Company</h1>
          </div>
          <div className="flex flex-col gap-4">
            <Link href="#">How we work</Link>
            <Link href="#">Terms of service</Link>
            <Link href="#">Pricing</Link>
            <Link href="#">FAQ</Link>
          </div>
        </div>
        <div className="text-lg flex flex-col gap-14">
          <div className="text-[26px] font-bold">
            <h1>Contact Us</h1>
          </div>
          <div className="flex flex-col gap-4">
            <Link href="#">
              Akshya Nagar 1st Block 1st Cross, <br />
              Rammurthy nagar, Bangalore-560016
            </Link>
            <Link href="#">+1 202-918-2132</Link>
            <Link href="#">beanscene@mail.com</Link>
            <Link href="#">www.beanscene.com</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
