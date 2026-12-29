"use client";

import { AdCarousel } from "@/components/AdCarousel";
import { CategoryBrowse } from "@/components/CategoryNav";
import { ServiceListingCard } from "@/components/discovery/HitCards";
import { HorizontalScroller } from "@/components/HorizontalScroller";
import { ShopCard } from "@/components/ShopCard";
import { useLocationDialog } from "@/components/location/LocationDialog";
import { useApp } from "@/context/AppContext";
import { useIsHydrated } from "@/lib/hydration";
import { fetchPublicServices, fetchSearch } from "@/lib/api";
import { BRAND } from "@/lib/constants";
import type { ServiceSearchHit } from "@/lib/types";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

export default function HomePage() {
  const { nearbyShops, locationLabel, shopRadiusKm, state, origin } = useApp();
  const hydrated = useIsHydrated();
  const displayLocation = hydrated ? locationLabel : "Connaught Place";
  const [nearbyServices, setNearbyServices] = useState<ServiceSearchHit[]>([]);

  const rankedShops = useMemo(
    () => [...nearbyShops].sort((a, b) => b.rating - a.rating || a.distanceKm - b.distanceKm),
    [nearbyShops],
  );
  const highlyRated = useMemo(() => {
    const featured = rankedShops.filter((shop) => shop.rating >= 4);
    if (featured.length === 0 || featured.length === rankedShops.length) return [];
    return featured.slice(0, 8);
  }, [rankedShops]);
  const highlyRatedIds = useMemo(
    () => new Set(highlyRated.map((shop) => shop.id)),
    [highlyRated],
  );
  const shopsNearYou = highlyRatedIds.size
    ? nearbyShops.filter((shop) => !highlyRatedIds.has(shop.id))
    : nearbyShops;

  useEffect(() => {
    let cancelled = false;
    fetchSearch({ lat: origin.lat, lng: origin.lng, filter: "services" })
      .then((res) => {
        if (!cancelled) setNearbyServices(res.services.slice(0, 12));
      })
      .catch(() => {
        fetchPublicServices()
          .then((rows) => {
            if (cancelled) return;
            setNearbyServices(
              rows.slice(0, 12).map((s) => {
                const shop = state.shops.find((x) => x.id === s.providerId);
                return {
                  id: s.id,
                  name: s.name,
                  startingPrice: s.startingPrice,
                  price: s.price,
                  bookingEnabled: s.bookingEnabled,
                  requestEnabled: s.requestEnabled,
                  durationMinutes: s.durationMinutes,
                  providerId: s.providerId,
                  providerName: shop?.name ?? "Provider",
                  type: "service" as const,
                };
              }),
            );
          })
          .catch(() => undefined);
      });
    return () => {
      cancelled = true;
    };
  }, [origin.lat, origin.lng, state.shops]);

  return (
    <div className="bg-surface">
      <div className="page-shell space-y-6 bg-surface py-5 md:space-y-7 md:py-7">
        <CategoryBrowse />

        {/* Community Trust Strip */}
        <section className="flex flex-col items-start justify-between gap-3 rounded-xl border border-border bg-white px-5 py-3.5 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary-light text-primary">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4" aria-hidden>
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
            </div>
            <div>
              <h2 className="text-sm font-bold text-ink">
                {BRAND.communityHeadline}
              </h2>
              <p className="text-xs text-muted">
                {BRAND.communitySubtext}
              </p>
            </div>
          </div>
          <Link href="/search?filter=shops" className="text-xs font-bold text-primary hover:underline shrink-0">
            Explore Local Shops →
          </Link>
        </section>

        {/* Home-hero ad bar + companion “Highly rated” strip that historically sat with it */}
        <AdCarousel ads={state.advertisements} />

        {highlyRated.length > 0 && (
          <HorizontalScroller title="Highly rated near you">
            {highlyRated.map((shop) => (
              <ShopCard key={shop.id} shop={shop} />
            ))}
          </HorizontalScroller>
        )}

        {(shopsNearYou.length > 0 || highlyRated.length === 0) && (
          <HorizontalScroller title={`Shops near ${displayLocation}`}>
            {shopsNearYou.map((shop) => (
              <ShopCard key={shop.id} shop={shop} />
            ))}
            {shopsNearYou.length === 0 && (
              <NoNearby label={displayLocation} radiusKm={shopRadiusKm} />
            )}
          </HorizontalScroller>
        )}

        {nearbyServices.length > 0 && (
          <HorizontalScroller title="Services near you">
            {nearbyServices.map((service) => (
              <ServiceListingCard key={service.id} service={service} providerName={service.providerName} />
            ))}
          </HorizontalScroller>
        )}
      </div>
    </div>
  );
}

function NoNearby({ label, radiusKm }: { label: string; radiusKm: number }) {
  const { openLocation } = useLocationDialog();
  return (
    <div className="space-y-3 rounded-2xl bg-champagne p-6 text-sm text-muted">
      <p>
        Nothing within {radiusKm} km of {label} yet.
      </p>
      <button
        type="button"
        onClick={openLocation}
        className="btn-primary btn-sm"
      >
        Change location
      </button>
    </div>
  );
}
