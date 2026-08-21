"use client";

import { useMemo, useState } from "react";
import { MediaReview } from "@/data/content";
import FilterBar from "@/components/FilterBar";
import MediaReviewCard from "@/components/MediaReviewCard";
import SectionHeading from "@/components/SectionHeading";

const TYPE_ORDER: MediaReview["type"][] = [
  "Movie",
  "TV Show",
  "Book",
  "Game",
  "Album",
  "Podcast",
  "Band",
  "Music",
  "Other",
];

const TYPE_TAB_LABELS: Record<MediaReview["type"], string> = {
  Movie: "Movies",
  "TV Show": "TV Shows",
  Book: "Books",
  Game: "Games",
  Album: "Albums",
  Podcast: "Podcasts",
  Band: "Bands",
  Music: "Music",
  Other: "Other",
};

export default function MediaReviewsSection({ reviews }: { reviews: MediaReview[] }) {
  const [selectedType, setSelectedType] = useState<MediaReview["type"] | null>(null);

  const typeOptions = useMemo(() => {
    const counts = new Map<MediaReview["type"], number>();
    for (const review of reviews) {
      counts.set(review.type, (counts.get(review.type) ?? 0) + 1);
    }
    return TYPE_ORDER.filter((type) => counts.has(type)).map((type) => ({
      id: type,
      label: TYPE_TAB_LABELS[type],
      count: counts.get(type) ?? 0,
    }));
  }, [reviews]);

  const visible = useMemo(() => {
    if (!selectedType) return reviews;
    return reviews.filter((review) => review.type === selectedType);
  }, [reviews, selectedType]);

  const handleSelect = (id: string) => {
    if (id === "all") {
      setSelectedType(null);
      return;
    }
    const type = id as MediaReview["type"];
    setSelectedType((prev) => (prev === type ? null : type));
  };

  return (
    <section
      id="extras"
      className="mb-12 section-gradient rounded-2xl p-8 shadow-lg backdrop-blur-sm"
    >
      <SectionHeading>Media Reviews</SectionHeading>
      {typeOptions.length > 1 && (
        <FilterBar
          options={typeOptions}
          selected={selectedType ? [selectedType] : []}
          onSelect={handleSelect}
          allCount={reviews.length}
          mode="single"
          ariaLabel="Filter reviews by media type"
        />
      )}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {visible.map((review) => (
          <MediaReviewCard
            key={`${review.type}-${review.title}`}
            review={review}
            span={review.span || 3}
            selectedType={selectedType}
            onTypeClick={handleSelect}
          />
        ))}
      </div>
      {visible.length === 0 && (
        <p className="text-center text-foreground/60 italic">
          No reviews match this type.
        </p>
      )}
    </section>
  );
}
