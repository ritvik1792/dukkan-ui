"use client";

import { useApp } from "@/context/AppContext";
import { BRAND_FALLBACK_HUE, CATEGORY_HUES } from "@/lib/constants";
import { formatInr, shopLocality } from "@/lib/format";
import { formatDistance } from "@/lib/geo";
import { ROUTES } from "@/lib/routes";
import type { NearbyShop } from "@/lib/types";
import { shopPromoLines } from "@/services/catalog";
import { isShopOpenNow } from "@/lib/shopOps";
import Link from "next/link";

function ShopArt({ shop }: { shop: NearbyShop }) {
  const { state } = useApp();
  const primary = shop.categoryIds[0] ?? "grocery";
  const hue = CATEGORY_HUES[primary] ?? BRAND_FALLBACK_HUE;
  const emoji = state.categories.find((c) => c.id === primary)?.emoji ?? "🏪";
  if (shop.imageUrl) {
    return (
      <div className="relative h-44 overflow-hidden sm:h-48">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={shop.imageUrl} alt="" className="absolute inset-0 h-full w-full object-cover" />
      </div>
    );
  }

  return (
    <div
      className="relative h-44 overflow-hidden sm:h-48"
      style={{
        background: `linear-gradient(155deg, hsl(${hue} 38% 86%) 0%, hsl(${hue} 32% 68%) 52%, hsl(${(hue + 14) % 360} 28% 52%) 100%)`,
      }}
    >
      <div
        className="absolute -right-10 -top-12 h-44 w-44 rounded-full opacity-35"
        style={{ background: `hsl(${hue} 42% 78%)` }}
      />
      <div
        className="absolute -bottom-8 left-6 h-32 w-32 rounded-full opacity-28"
        style={{ background: `hsl(${(hue + 22) % 360} 36% 74%)` }}
      />
      <div className="absolute inset-0 flex items-center justify-center text-7xl opacity-50">
        {emoji}
      </div>
    </div>
  );
}

function StarMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="h-3 w-3">
      <path
        d="M12 3.6l2.35 4.76 5.25.76-3.8 3.7.9 5.24L12 15.58 7.3 18.06l.9-5.24-3.8-3.7 5.25-.76L12 3.6z"
        fill="currentColor"
      />
    </svg>
  );
}

export function ShopCard({
  shop,
  layout = "rail",
}: {
  shop: NearbyShop;
  layout?: "rail" | "grid";
}) {
  const { selectShop, state } = useApp();
  const categoryNames = shop.categoryIds
    .map((id) => state.categories.find((c) => c.id === id)?.name)
    .filter(Boolean)
    .slice(0, 2);
  const promos = shopPromoLines(
    shop,
    state.listings,
    state.coupons,
    state.promoTags,
    state.settings.quickDeliveryEnabled,
  );
  const headline = promos[0];
  const more = Math.max(0, promos.length - 1);

  return (
    <Link
      href={`${ROUTES.shopDashboard}?id=${encodeURIComponent(shop.id)}`}
      onClick={() => selectShop(shop.id)}
      className={`group flex snap-start flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-[0_2px_10px_rgba(17,24,39,0.04)] transition duration-200 ease-out hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(17,24,39,0.08)] ${
        layout === "grid" ? "w-full" : "min-w-[17rem] flex-[1_0_18.5rem] sm:flex-[1_0_19.5rem]"
      }`}
    >
      <div className="relative overflow-hidden">
        <ShopArt shop={shop} />
        {isShopOpenNow(shop) ? (
          <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-md bg-white/95 px-2 py-0.5 text-[11px] font-bold text-emerald-700 shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
            Open
          </span>
        ) : (
          <span className="absolute right-3 top-3 rounded-md bg-ink/80 px-2 py-0.5 text-[11px] font-semibold text-white">
            Closed
          </span>
        )}
      </div>

      <div className="space-y-1 px-3.5 py-3 text-[12px] text-muted">
        <div className="flex items-start justify-between gap-2">
          <h3 className="min-w-0 truncate text-[15px] font-bold tracking-tight text-ink">
            {shop.name}
          </h3>
          {shop.rating > 0 ? (
            <span className="inline-flex shrink-0 items-center gap-1 rounded-md bg-emerald-700 px-1.5 py-0.5 text-[11px] font-bold text-white tabular-nums">
              <StarMark />
              {shop.rating.toFixed(1)}
            </span>
          ) : (
            <span className="shrink-0 rounded-md bg-champagne px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-muted">
              New
            </span>
          )}
        </div>
        <div className="flex items-center justify-between gap-3">
          <p className="min-w-0 truncate font-medium text-ink/75">{categoryNames.join(" · ") || "Local store"}</p>
          <p className="shrink-0 font-semibold text-ink/80 tabular-nums">{formatDistance(shop.distanceKm)}</p>
        </div>
        <div className="flex items-center justify-between gap-3 text-[11px]">
          <p className="min-w-0 truncate">{shopLocality(shop.address)}</p>
          <p className="shrink-0 tabular-nums">
            {shop.minOrderAmount > 0 ? `${formatInr(shop.minOrderAmount)} min` : "No min"}
          </p>
        </div>
      </div>

      {headline && (
        <div className="mt-auto flex items-center justify-between gap-2 border-t border-border/80 bg-primary-light/60 px-3.5 py-2 text-[11px] font-semibold text-primary">
          <span className="flex min-w-0 items-center gap-1.5 truncate">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-3.5 w-3.5 shrink-0" aria-hidden>
              <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
              <line x1="7" y1="7" x2="7.01" y2="7" />
            </svg>
            <span className="truncate">{headline}</span>
          </span>
          {more > 0 && <span className="shrink-0 font-bold text-primary-hover">+{more}</span>}
        </div>
      )}
    </Link>
  );
}
