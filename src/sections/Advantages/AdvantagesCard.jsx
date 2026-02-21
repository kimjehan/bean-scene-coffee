export const AdvantagesCard = ({ img, title, desc }) => {
  return (
    <article className="flex flex-col items-center border border-[#F9C06A] bg-[#F9C06A]/15 w-[280px] py-9 px-10 text-center">
      <img className="w-[88px] pb-6" src={img} alt={title} />
      <h3 className="text-[#603809] text-[28px] pb-2">{title}</h3>
      <p className="text-[#707070] text-xl">{desc}</p>
    </article>
  );
};
