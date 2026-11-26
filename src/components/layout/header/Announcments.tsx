import { useCountdown } from "../../../hooks/useCountdown";

function Announcments() {
  const { minutes, seconds, isFinished } = useCountdown(
    new Date("2026-11-28T00:00:00"),
  );
  if (isFinished) return null;
  return (
    <div className="bg-ink text-white">

    <div className="mx-auto flex h-10.5 w-full items-center justify-center gap-4 px-4 text-center sm:px-6 lg:px-8 xl:max-w-content xl:px-0">
      <p className="text-[12px] leading-[1.2] font-medium sm:text-[14px]">
        New season coming!&nbsp; Discount 10% for all product!&nbsp;{" "}
        <a href="#product" className="underline underline-offset-2">
          Checkout Now!
        </a>
      </p>
      <span className="hidden h-4.5 w-12.25 font-semibold items-center justify-center rounded-[23px] bg-[#383838] text-[12px] leading-none sm:flex">
        {minutes}:{seconds}
      </span>
    </div>
    </div>
  );
}

export default Announcments;
