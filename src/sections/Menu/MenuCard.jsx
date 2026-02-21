import { Button } from "../../components/Button";

export const MenuCard = ({ img, title, desc, price }) => {
  return (
    <article className="w-[280px] bg-[#F9C06A]/15 relative">
      <img src={img} alt={title} />
      <div className="border-l border-r border-b border-[#F9C06A] py-3.5 pb-[42px] space-y-1.5 text-center ">
        <h3 className="font-bold text-2xl text-[#603809]">{title}</h3>
        <p>{desc}</p>
        <p className="font-bold text-lg text-[#603809]">{price}</p>
        <div className="absolute flex justify-center bottom-0 translate-y-[50%] left-0 right-0">
          <Button>Order Now</Button>
        </div>
      </div>
    </article>
  );
};
