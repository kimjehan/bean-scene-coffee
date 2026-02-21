export const Button = ({ children }) => {
  return (
    <button className="font-bold cursor-pointer py-3.5 px-7 bg-[#F9C06A] text-black text-sm rounded-3xl shadow shadow-[#F9C06A]/25">
      {children}
    </button>
  );
};
