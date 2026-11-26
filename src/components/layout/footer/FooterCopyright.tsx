import { config } from '../../../config';

/** Copyright line and language/currency selectors. */
export function FooterCopyright() {
  return (
    <div className="mt-18 flex w-full flex-col gap-4 border-t border-dashed border-[#a3a3a3] pt-6 text-sm leading-5.5 text-[#3e3e59] sm:flex-row sm:items-center sm:justify-between">
      <p>© John Lewis plc 2001 - 2024</p>
      <div className="flex items-center gap-8">
        <button type="button" className="flex items-center gap-2 font-medium text-[#121212]">
          <img src="/figma/flag.svg" width={18} height={14} alt="" aria-hidden />
          English
          <img src="/figma/chevron-down.svg" width={18} height={18} alt="" aria-hidden />
        </button>
        <button type="button" className="font-medium text-[#121212]">
          {config.currency}
        </button>
      </div>
    </div>
  );
}
