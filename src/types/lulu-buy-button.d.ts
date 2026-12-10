import type { HTMLAttributes } from "react";

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "lulu-buy-button": HTMLAttributes<HTMLElement> & {
        "buy-button-id": string;
        variant?: "button-only" | "product-preview" | "product-showcase";
      };
    }
  }
}
