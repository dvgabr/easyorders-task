import { useCountdown } from "../../../hooks/useCountdown";

function Announcments() {
  const { minutes, seconds, isFinished } = useCountdown(
    new Date("2026-12-28T00:00:00"),
  );
  if (isFinished) return null;
  return (
    <div className="bg-ink text-white">
      <div className="mx-auto flex h-12 items-center justify-center px-4 text-center sm:px-6 lg:px-8 xl:px-0">
        <p className="leading-[1.2] font-medium text-[14px] inline-block">
          New season coming!&nbsp; Discount 10% for all product!&nbsp;{" "}
          <a href="#product" className="underline underline-offset-2">
            Checkout Now!
          </a>
          &nbsp;
          <span className="h-4.5 px-2 font-semibold rounded-[23px] bg-[#383838] text-[12px] leading-none inline-block pt-0.5 align-middle">
            {minutes < 10 ? "0".concat(String(minutes)) : minutes}:
            {seconds < 10 ? "0".concat(String(seconds)) : seconds}
          </span>
        </p>
      </div>
    </div>
  );
}

export default Announcments;