import { Button } from "../../components/Button";

export const HeroSection = () => {
  return (
    <section className="relative">
      <div className="absolute inset-0">
        <img
          className="size-full object-cover"
          src="/assets/images/hero-section-bg.png"
          alt="bg"
        />
      </div>
      <div className="relative z-20 pt-48 pb-24 container mx-auto">
        <div className="w-[528px] text-white">
          <p className="text-xl">We’ve got your morning covered with</p>
          <h1 className="font-logo text-[220px]">Coffee</h1>
          <p className="text-xl mb-5">
            It is best to start your day with a cup of coffee. Discover the best
            flavours coffee you will ever have. We provide the best for our
            customers.
          </p>
          <Button>Order Now</Button>
        </div>
      </div>
    </section>
  );
};
