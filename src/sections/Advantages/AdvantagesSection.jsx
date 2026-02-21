import { AdvantagesCard } from "./AdvantagesCard";
import { Button } from "../../components/Button";

const advantageslist = [
  {
    img: "/assets/images/advantages/supreme-beans.png",
    title: "Supreme Beans",
    desc: "Beans that provides great taste",
  },
  {
    img: "./assets/images/advantages/quality.png",
    title: "High Quality",
    desc: "We provide the highest quality",
  },
  {
    img: "./assets/images/advantages/extraordinary.png",
    title: "Extraordinary ",
    desc: "Coffee like you have never tasted",
  },
  {
    img: "./assets/images/advantages/affordable.png",
    title: "Affordable Price",
    desc: "Our Coffee prices are easy to afford",
  },
];

export const AdvantagesSection = () => {
  return (
    <div className="pb-[82px]">
      <div className="text-center">
        <h1 className="text-[#603809] text-[54px] font-bold pb-4">
          Why are we different?
        </h1>
        <p className="text-[#707070] text-[20px] pb-8">
          We don’t just make your coffee, we make your day!
        </p>
      </div>
      <ul className="flex container mx-auto justify-between">
        {advantageslist.map(({ img, title, desc }, index) => {
          return (
            <AdvantagesCard key={index} img={img} title={title} desc={desc} />
          );
        })}
      </ul>
      <div className="text-center">
        <p className="text-[#707070] text-[20px] pt-8">
          Great ideas start with great coffee, Lets help you achieve that
        </p>
        <h3 className="text-[#603809] text-3xl font-bold pb-6">
          Get started today.
        </h3>
        <Button>Join Us</Button>
      </div>
    </div>
  );
};
