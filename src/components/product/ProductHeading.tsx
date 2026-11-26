interface Props {
  brand?: string;
  name: string;
}

/** Brand/eyebrow line and product title. */
export function ProductHeading({ brand, name }: Props) {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-[14px] font-medium tracking-[0.16px] text-ink-faint sm:text-[16px]">
        {brand ?? 'John Lewis ANYDAY'}
      </p>
      <h1 className="font-display text-[28px] font-semibold leading-[1.2] tracking-[-0.18px] text-ink-strong sm:text-[36px]">
        {name}
      </h1>
    </div>
  );
}
