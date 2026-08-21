"use client";

import { useMemo, useState } from "react";
import { TechnicalBook } from "@/data/content";
import FilterBar from "@/components/FilterBar";
import SectionHeading from "@/components/SectionHeading";
import TechnicalBookCard from "@/components/TechnicalBookCard";

export default function TechnicalBooksSection({ books }: { books: TechnicalBook[] }) {
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const tagOptions = useMemo(() => {
    const counts = new Map<string, number>();
    for (const book of books) {
      for (const tag of book.tags ?? []) {
        counts.set(tag, (counts.get(tag) ?? 0) + 1);
      }
    }
    return Array.from(counts.entries())
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([id, count]) => ({ id, label: id, count }));
  }, [books]);

  const visible = useMemo(() => {
    if (selectedTags.length === 0) return books;
    return books.filter((book) =>
      (book.tags ?? []).some((tag) => selectedTags.includes(tag))
    );
  }, [books, selectedTags]);

  const handleSelect = (id: string) => {
    if (id === "all") {
      setSelectedTags([]);
      return;
    }
    setSelectedTags((prev) =>
      prev.includes(id) ? prev.filter((tag) => tag !== id) : [...prev, id]
    );
  };

  return (
    <section
      id="notes"
      className="mb-12 section-gradient rounded-2xl p-8 shadow-lg backdrop-blur-sm"
    >
      <SectionHeading>Useful Texts and Notes</SectionHeading>
      {tagOptions.length > 0 && (
        <FilterBar
          options={tagOptions}
          selected={selectedTags}
          onSelect={handleSelect}
          allCount={books.length}
          ariaLabel="Filter notes by topic"
        />
      )}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {visible.map((book) => (
          <TechnicalBookCard
            key={book.title}
            book={book}
            span={book.span || 3}
            selectedTags={selectedTags}
            onTagClick={handleSelect}
          />
        ))}
      </div>
      {visible.length === 0 && (
        <p className="text-center text-foreground/60 italic">
          No notes match the selected tags.
        </p>
      )}
    </section>
  );
}
