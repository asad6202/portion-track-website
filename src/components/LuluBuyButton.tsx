type LuluBuyButtonProps = {
  price: string;
  checkoutUrl: string;
};

export function LuluBuyButton({ price, checkoutUrl }: LuluBuyButtonProps) {
  return (
    <div className="flex w-full flex-col items-center gap-2">
      <a
        href={checkoutUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex w-full items-center justify-center rounded-full border-2 border-brand-green bg-white px-5 py-3 text-center text-sm font-semibold text-brand-green transition-colors hover:bg-brand-green-soft"
      >
        Buy the Lay-Flat Spiral – {price}
      </a>
      <p className="max-w-[16rem] text-center text-xs leading-relaxed text-muted">
        Printed to order, ships in about 1–2 weeks.
      </p>
    </div>
  );
}
