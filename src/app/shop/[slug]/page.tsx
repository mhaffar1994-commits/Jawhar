import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getMoment, moments } from "../catalogue";
import { EditorialSections, ExpositionHero, PurchaseModule, RelatedMoments } from "../shop-components";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return moments.map(moment => ({ slug: moment.slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const moment = getMoment(slug);
  return moment ? { title: `${moment.name} — Jawhar`, description: moment.description } : { title: "Moment not found — Jawhar" };
}
export default async function ExpositionPage({ params }: Props) {
  const { slug } = await params;
  const moment = getMoment(slug);
  if (!moment) notFound();
  return (
    <>
      <ExpositionHero moment={moment} />
      <EditorialSections chapters={moment.chapters} />
      <PurchaseModule moment={moment} />
      <RelatedMoments moments={moments.filter(other => other.slug !== moment.slug)} />
    </>
  );
}
