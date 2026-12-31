"use client";

import Image from "next/image";
import Link from "next/link";
import { createContext, useContext, useRef, useSyncExternalStore, type ReactNode } from "react";
import { getMoment, momentHref, moments, priceLabel, volumeLabel } from "./catalogue";

type Bag = Record<string, number>;
const storageKey = "jawhar-shop-bag-v1";
const emptyBag: Bag = {};
let cache: Bag = emptyBag;
let cachedRaw: string | null | undefined;
const listeners = new Set<() => void>();

function parseBag(raw: string | null): Bag {
  if (!raw) return emptyBag;
  try {
    const value: unknown = JSON.parse(raw);
    if (!value || typeof value !== "object" || Array.isArray(value)) return emptyBag;
    const result: Bag = {};
    for (const moment of moments) {
      const quantity = (value as Record<string, unknown>)[moment.slug];
      if (typeof quantity === "number" && Number.isInteger(quantity) && quantity > 0) result[moment.slug] = Math.min(quantity, 99);
    }
    return result;
  } catch {
    return emptyBag;
  }
}
function snapshot(): Bag {
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (raw !== cachedRaw) {
      cachedRaw = raw;
      cache = parseBag(raw);
    }
  } catch { /* Retain in-memory bag when device storage is unavailable. */ }
  return cache;
}
function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => { if (event.key === storageKey || event.key === null) listener(); };
  window.addEventListener("storage", onStorage);
  return () => { listeners.delete(listener); window.removeEventListener("storage", onStorage); };
}
function updateBag(next: Bag) {
  cache = next;
  cachedRaw = JSON.stringify(next);
  try { window.localStorage.setItem(storageKey, cachedRaw); } catch { /* Bag remains usable in memory. */ }
  listeners.forEach(listener => listener());
}
function changeQuantity(slug: string, quantity: number) {
  if (!getMoment(slug)) return;
  const next = { ...snapshot() };
  if (quantity <= 0) delete next[slug];
  else next[slug] = Math.max(1, Math.min(99, Math.floor(quantity)));
  updateBag(next);
}

type BagContextValue = { bag: Bag; count: number; add: (slug: string, quantity?: number) => void; open: () => void };
const BagContext = createContext<BagContextValue | null>(null);
const focus = "focus-visible:outline-2 focus-visible:outline-offset-4";

export function useBag() {
  const value = useContext(BagContext);
  if (!value) throw new Error("Shop bag requires BagProvider");
  return value;
}

export function QuantityControl({ quantity, onChange, label }: { quantity: number; onChange: (quantity: number) => void; label: string }) {
  return (
    <div className="inline-flex min-h-12 items-center border border-[#967bb6]/35" role="group" aria-label={label}>
      <button type="button" aria-label={`Decrease ${label}`} className={`grid min-h-12 min-w-11 place-items-center text-xl disabled:opacity-30 ${focus}`} disabled={quantity <= 1} onClick={() => onChange(quantity - 1)}>−</button>
      <output className="min-w-8 text-center text-sm tabular-nums" aria-live="polite">{quantity}</output>
      <button type="button" aria-label={`Increase ${label}`} className={`grid min-h-12 min-w-11 place-items-center text-xl disabled:opacity-30 ${focus}`} disabled={quantity >= 99} onClick={() => onChange(quantity + 1)}>+</button>
    </div>
  );
}

export function BagProvider({ children }: { children: ReactNode }) {
  const bag = useSyncExternalStore(subscribe, snapshot, () => emptyBag);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const count = Object.values(bag).reduce((sum, quantity) => sum + quantity, 0);
  const open = () => {
    if (dialog.current && !dialog.current.open) {
      opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      dialog.current.showModal();
    }
  };
  const close = () => dialog.current?.close();
  const add = (slug: string, quantity = 1) => {
    if (!getMoment(slug)) return;
    changeQuantity(slug, (snapshot()[slug] ?? 0) + Math.max(1, Math.floor(quantity)));
    open();
  };
  return (
    <BagContext.Provider value={{ bag, count, add, open }}>
      {children}
      <dialog ref={dialog} aria-labelledby="bag-title" onClose={() => opener.current?.focus()} onClick={(event) => { if (event.target === event.currentTarget) close(); }} className="shop-bag m-0 ml-auto h-dvh max-h-none w-full max-w-[480px] overflow-y-auto border-0 bg-[#dfcebc] p-0 text-black">
        <div className="flex min-h-full flex-col p-6 md:p-9">
          <div className="flex items-start justify-between gap-4 border-b border-[#967bb6]/25 pb-6">
            <div><h2 id="bag-title" className="font-serif text-4xl leading-none">Your bag</h2><p className="mt-3 text-sm text-[#49365c]">Preview only · no orders or payments</p></div>
            <button type="button" autoFocus aria-label="Close bag" onClick={close} className={`grid size-11 shrink-0 place-items-center rounded-full border border-[#967bb6]/35 text-2xl ${focus}`}>×</button>
          </div>
          {count === 0 ? (
            <div className="flex flex-1 flex-col justify-center py-12">
              <p className="font-serif text-3xl italic">Your bag is empty.</p>
              <button type="button" onClick={close} className={`mt-6 self-start border-b border-[#967bb6] py-2 text-sm text-[#49365c] ${focus}`}>Continue exploring</button>
            </div>
          ) : (
            <>
              <ul className="flex-1">
                {moments.filter(moment => bag[moment.slug]).map(moment => (
                  <li key={moment.slug} className="grid grid-cols-[88px_minmax(0,1fr)] gap-4 border-b border-[#967bb6]/20 py-6">
                    <Link href={momentHref(moment.slug)} onClick={close} aria-label={`Explore ${moment.name}`} className={`bg-[#f3ebe2] ${focus}`}>
                      <Image src={"/assets/images/" + moment.image} alt="" width={1024} height={1536} className="h-full w-full object-contain p-2" />
                    </Link>
                    <div className="min-w-0">
                      <Link href={momentHref(moment.slug)} onClick={close} className={`font-serif text-2xl italic hover:underline ${focus}`}>{moment.name}</Link>
                      <p className="mt-1 text-xs text-black/75">{volumeLabel(moment)} · {priceLabel(moment)}</p>
                      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                        <QuantityControl quantity={bag[moment.slug]} label={`${moment.name} quantity`} onChange={quantity => changeQuantity(moment.slug, quantity)} />
                        <button type="button" onClick={() => changeQuantity(moment.slug, 0)} className={`min-h-11 text-xs underline underline-offset-4 ${focus}`}>Remove</button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="pt-7">
                <p className="flex justify-between gap-3 text-sm"><span>Items</span><span>{count}</span></p>
                <p className="mt-3 flex justify-between gap-3 text-sm"><span>Subtotal</span><span>Pricing pending</span></p>
                <button type="button" disabled className="mt-6 min-h-14 w-full bg-[#967bb6]/25 px-6 text-sm text-black/65">Checkout not available</button>
                <p className="mt-3 text-xs leading-relaxed text-black/70">Your selection is stored only on this device. Checkout, delivery and payments will be enabled in a future release.</p>
              </div>
            </>
          )}
        </div>
      </dialog>
    </BagContext.Provider>
  );
}
