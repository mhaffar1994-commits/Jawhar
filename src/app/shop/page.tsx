import type { Metadata } from "next";
import { moments } from "./catalogue";
import { BotanicalMaterialsEntry, ShopTheMoments, Triptych } from "./shop-components";

export const metadata: Metadata = {
  title: "Jawhar Moments — Essence of Levant",
  description: "Discover Phoenix Rose, Neroli Madonna and Lady Lavender: a moment in the life of a botanical.",
};

export default function ShopPage() {
  return (
    <>
      <Triptych moments={moments} />
      <ShopTheMoments moments={moments} />
      <BotanicalMaterialsEntry />
    </>
  );
}
