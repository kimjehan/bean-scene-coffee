export const ContactSection = () => {
  return (
    <div className="relative z-20">
      <div className="absolute z-0 top-0 bottom-0 left-0 right-0">
        <img
          src="assets/images/contact/contact-bg.png"
          alt="contact-bg"
          className="w-full object-cover h-full"
        />
      </div>
      <div className="relative text-center pt-[80px]">
        <h1 className="pb-4 font-bold text-[54px] text-white">
          Subscribe to get the Latest News
        </h1>
        <p className="text-white text-xl pb-[26px]">
          Don’t miss out on our latest news, updates, tips and special offers
        </p>
        <div className="flex items-center justify-center w-1/2 max-w-[642px] mx-auto pb-[80px]">
          <input
            type="text"
            placeholder="Enter your mail"
            className="bg-white flex-1 h-[66px] px-7"
          />
          <button className="bg-[#F4A460] text-brown-900 font-semibold px-8 h-[66px]">
            Suscribe
          </button>
        </div>
      </div>
    </div>
  );
};
