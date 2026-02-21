import { MenuCard } from "./MenuCard";

const menuList = [
  {
    img: "./assets/images/menu/capuccino.png",
    title: "Cappuccino",
    desc: "Coffee 50% | Milk 50%",
    price: "$8.50",
  },
  {
    img: "./assets/images/menu/chai-latte.png",
    title: "Chai Latte",
    desc: "Coffee 50% | Milk 50%",
    price: "$8.50",
  },
  {
    img: "./assets/images/menu/macchiato.png",
    title: "Macchiato",
    desc: "Coffee 50% | Milk 50%",
    price: "$8.50",
  },
  {
    img: "./assets/images/menu/expresso.png",
    title: "Expresso",
    desc: "Coffee 50% | Milk 50%",
    price: "$8.50",
  },
];

export const MenuSection = () => {
  return (
    <div className="container w-full mx-auto mb-24">
      <div className="space-y-4">
        <h1 className="text-[#603809] font-bold text-[56px] text-center">
          Enjoy a new blend of coffee style
        </h1>
        <p className="text-[#707070] font-bold text-xl text-center mb-8">
          Explore all flavours of coffee with us. There is always a new cup
          worth experiencing
        </p>
      </div>
      <ul className="flex justify-between">
        {menuList.map((value, index) => {
          return (
            <MenuCard
              key={index}
              img={value.img}
              title={value.title}
              desc={value.desc}
              price={value.price}
            />
          );
        })}
      </ul>
    </div>
  );
};
