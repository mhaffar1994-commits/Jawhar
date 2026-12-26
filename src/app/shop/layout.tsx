import { type ReactNode } from "react";
import { Footer } from "../homepage-sections";
import { BagProvider } from "./bag";
import { ShopHeader } from "./shop-components";

export default function ShopLayout({ children }: { children: ReactNode }) {
  return (
    <BagProvider>
      <div id="top" className="min-h-screen bg-[#dfcebc] text-black">
        <a href="#shop-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:bg-[#dfcebc] focus:p-3">Skip to shop content</a>
        <ShopHeader />
        <main id="shop-content" className="scroll-mt-[88px]">{children}</main>
        <Footer />
      </div>
    </BagProvider>
  );
}
