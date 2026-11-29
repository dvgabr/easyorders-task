import { ChevronDown } from 'lucide-react';
import { config } from '../../../config';

const COPYRIGHT_YEAR = new Date().getFullYear();

export function FooterCopyright() {
  return (
    <div className="mt-18 flex w-full gap-4 border-dashed flex-wrap border-t-2 border-[#a3a3a3] pt-6 text-sm leading-5.5 text-[#3e3e59] flex-row items-center justify-end sm:justify-between">
      <p className='text-[#3E3E59] text-start block max-sm:w-full'>© Gabr Store plc 2001 - {COPYRIGHT_YEAR}</p>
      <div className="flex items-center gap-8">
        <button type="button" className="flex items-center justify-between gap-2 w-24.5 font-medium text-[#121212]">
          <img src="/figma/flag.svg" width={18} height={14} alt="" aria-hidden />
          English
          <ChevronDown size={18}/>
        </button>
        <button type="button" className="flex items-center justify-between gap-2 w-24.5 font-medium text-[#121212]">
      
          {config.currency}
          <ChevronDown size={18}/>
        </button>
       
      </div>
    </div>
  );
}
