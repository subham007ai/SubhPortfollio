"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { NOTE_CATEGORIES, notes, type NoteCategory } from "@/content/notes";
import { playTick } from "@/lib/sound";

type Filter = "All" | NoteCategory;

export default function NotesShelf() {
  const [selected, setSelected] = useState<Filter>("All");
  const categories: Filter[] = ["All", ...NOTE_CATEGORIES];

  const visible = selected === "All"
    ? notes
    : notes.filter(note => note.category === selected);

  return (
    <section className="chapter reveal reveal-3" aria-labelledby="notes-heading">
      <div className="yt-head notes-head">
        <div>
          <span className="dot-matrix">Read</span>
          <h2 id="notes-heading">Written Notes</h2>
        </div>
      </div>

      <div className="journey-tabs notes-tabs" role="group" aria-label="Filter written notes by category">
        {categories.map(cat => (
          <button
            key={cat}
            type="button"
            aria-pressed={selected === cat}
            className="journey-tab pressable"
            onClick={() => {
              playTick();
              setSelected(cat);
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {visible.length > 0 ? (
        <ul className="notes-list">
          {visible.map(note => (
            <li key={note.slug} className="note-row">
              <div className="note-meta tabular">
                <span>{note.date}</span>
                <span className="note-cat">{note.category}</span>
              </div>
              <div className="note-body">
                <h3>
                  {note.href ? (
                    <Link href={note.href}>
                      <span>{note.title}</span>
                      <ArrowUpRight size={15} />
                    </Link>
                  ) : (
                    note.title
                  )}
                </h3>
                <p>{note.dek}</p>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <div className="notes-empty">
          <p>
            {selected === "All"
              ? "Writing soon across Engineering, AI & Technology, Business & Finance, and Personal Experiences."
              : `No articles published under ${selected} yet.`}
          </p>
        </div>
      )}
    </section>
  );
}
