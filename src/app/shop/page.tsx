import { pageMetadata } from "../site-info";
import { moments } from "./catalogue";
import { BotanicalMaterialsEntry, ShopTheMoments, Triptych } from "./shop-components";

export const metadata = pageMetadata(
  "/shop",
  "Jawhar Moments — Essence of Levant",
  "Discover Phoenix Rose, Neroli Madonna and Lady Lavender: a moment in the life of a botanical.",
  { url: "/assets/images/shop-rose.webp", alt: "Rose held in warm sunlight" },
);

export default function ShopPage() {
  return (
    <>
      <Triptych moments={moments} />
      <ShopTheMoments moments={moments} />
      <BotanicalMaterialsEntry />
    </>
  );
}
