import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getMoment, moments, momentHref } from "../catalogue";
import { pageMetadata } from "../../site-info";
import { EditorialSections, ExpositionHero, PurchaseModule, RelatedMoments } from "../shop-components";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return moments.map(moment => ({ slug: moment.slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const moment = getMoment(slug);
  return moment
    ? pageMetadata(momentHref(moment.slug), `${moment.name} — Jawhar`, moment.description, { url: moment.hero.src, alt: moment.hero.alt })
    : { title: "Moment not found — Jawhar" };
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
