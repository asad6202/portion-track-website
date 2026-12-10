"use client";

import Script from "next/script";

type LuluBuyButtonProps = {
  buyButtonId: string;
  price: string;
  checkoutUrl: string;
};

export function LuluBuyButton({
  buyButtonId,
  price,
  checkoutUrl,
}: LuluBuyButtonProps) {
  return (
    <div className="flex w-full flex-col items-center gap-1">
      <Script src="https://js.lulu.com/lulu-buy.js" strategy="afterInteractive" />
      <p className="text-sm font-semibold text-foreground">
        Lay-Flat Spiral Edition
      </p>
      <p className="text-xs font-medium text-muted">{price}</p>
      <div className="lulu-buy-wrap flex min-h-[44px] w-full flex-col items-center justify-center">
        <lulu-buy-button
          buy-button-id={buyButtonId}
          variant="product-showcase"
        />
        <a
          href={checkoutUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="lulu-buy-fallback mt-1 inline-flex w-full items-center justify-center rounded-full border-2 border-brand-green px-6 py-2.5 text-sm font-semibold text-brand-green transition-opacity hover:opacity-90"
        >
          Lay-Flat Spiral Edition
        </a>
      </div>
    </div>
  );
}
