import { Button } from "../../components/Button";

export const OrderNowSection = () => {
  return (
    <div className="relative text-white">
      {/* images */}
      <div className="absolute left-0 top-0 right-0 bottom-0 z-0">
        <img
          src="/assets/images/order-now/bg.png"
          className="w-full h-full object-cover"
          alt="bg"
        />
      </div>
      <div className="absolute top-1/2 -translate-y-1/2 h-4/5 right-[10%]">
        <img
          src="/assets/images/order-now/coffee.png"
          alt="coffee"
          className="h-full w-fit"
        />
      </div>
      {/* content */}
      <div className="container relative z-10 mx-auto">
        <div className="w-[574px] py-[136px]">
          <h1 className="text-[54px] font-bold pb-6">
            Get a chance to have an Amazing morning
          </h1>
          <p className="text-xl pb-6">
            We are giving you are one time opportunity to experience a better
            life with coffee.
          </p>
          <Button>Order Now</Button>
        </div>
      </div>
    </div>
  );
};
