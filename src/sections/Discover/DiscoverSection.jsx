import { Button } from "../../components/Button";

export const DiscoverSection = () => {
  return (
    <section className="container relative mx-auto flex items-center justify-between py-20">
      <div className="w-[586px] space-y-7">
        <h1 className="text-[54px] font-semibold text-[#603809]">
          Discover the best coffee
        </h1>
        <p className="text-xl text-[#707070]">
          Bean Scene is a coffee shop that provides you with quality coffee that
          helps boost your productivity and helps build your mood. Having a cup
          of coffee is good, but having a cup of real coffee is greater. There
          is no doubt that you will enjoy this coffee more than others you have
          ever tasted.
        </p>
        <Button>Learn More</Button>
      </div>
      <div>
        <img
          className="size-[484px] object-cover"
          src="/assets/images/cup-coffee-bg.png"
          alt=""
        />
      </div>
    </section>
  );
};
