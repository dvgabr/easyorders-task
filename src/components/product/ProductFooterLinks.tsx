import { SocialShare } from '../shared/SocialShare';

interface Props {
  title: string;
}

/** Delivery link and share controls at the bottom of the info column. */
export function ProductFooterLinks({ title }: Props) {
  return (
    <div className="flex flex-col gap-4">
      <a
        href="#delivery-terms"
        className="w-fit text-[14px] font-medium text-ink-subtle underline underline-offset-[3px] sm:text-[16px]"
      >
        Delivery T&amp;C
      </a>
      <SocialShare title={title} />
    </div>
  );
}
