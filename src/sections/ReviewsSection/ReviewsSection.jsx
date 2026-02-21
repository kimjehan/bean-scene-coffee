import { Button } from "../../components/Button";

export const ReviewsSection = () => {
  return (
    <div className="mt-[82px]">
      <div className="text-center">
        <h1 className="text-[#603809] text-[54px] pb-[16px]">
          Our coffee perfection feedback
        </h1>
        <p className="text-[#707070] pb-[45px]">
          Our customers has amazing things to say about us
        </p>
      </div>
      <article className="w-[71%] bg-[#F9C06A]/15 mb-[250px] border border-[#F9C06A] mx-auto text-center relative">
        <p className="pt-32 px-[100px] text-lg text-[#707070] font-semibold">
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry. Lorem Ipsum has been the industry's standard dummy text ever
          since the 1500s, when an unknown printer took a galley of type and
          scrambled it to make a type specimen book. It has survived not only
          five centuries, but also the leap into electronic typesetting,
          remaining essentially unchanged. It was popularised in the 1960s with
          the release of Letraset.....
        </p>
        <h3 className="pt-7 text-[32px] text-[#603809]">Jonny Thomas</h3>
        <p className="pt-1 text-[#707070] text-xl  pb-24">Project Manager</p>
        <div className="absolute left-1/2  bottom-0 translate-y-1/2 -translate-x-1/2">
          <img
            className="w-[112px]"
            src="assets/images/avatar/avatar-reviews.png"
            alt=""
          />
        </div>

        <button className="absolute left-0 bottom-1/2 p-8 bg-[#F9C06A] rounded-2xl shadow translate-y-1/2 -translate-x-1/2">
          <img
            src="/assets/icons/left-arrow.svg"
            alt="arrow"
            className="size-4"
          />
        </button>
        <button className="absolute right-0 bottom-1/2 p-8 bg-[#F9C06A] rounded-2xl shadow translate-y-1/2 translate-x-1/2">
          <img
            src="/assets/icons/right-arrow.svg"
            alt="arrow"
            className="size-4"
          />
        </button>
        <div className="absolute top-28  left-5 text-[220px] font-bold leading-0 text-[#603809]">
          “
        </div>
      </article>
    </div>
  );
};
