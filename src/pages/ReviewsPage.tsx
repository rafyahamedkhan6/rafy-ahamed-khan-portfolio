import React, { useState } from 'react';
import { BookOpen, Eye, EyeOff, Film } from 'lucide-react';
import { Language } from '../types';
import { bookReviewsData, movieReviewsData } from '../data/reviews';

interface ReviewsPageProps {
  lang: Language;
}

export const ReviewsPage: React.FC<ReviewsPageProps> = ({ lang }) => {
  const [revealedSpoilers, setRevealedSpoilers] = useState<Record<string, boolean>>({});

  const toggleSpoiler = (id: string) => {
    setRevealedSpoilers((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      <header className="space-y-3 border-b border-[#E5E5E5] dark:border-[#262626] pb-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#B89B5E]">
          {lang === 'bn' ? 'সাহিত্য ও চলচ্চিত্র সমালোচনা' : 'Literature & Cinema'}
        </p>
        <h1 className={`font-editorial text-3xl sm:text-4xl font-semibold ${lang === 'bn' ? 'font-bn-serif' : ''}`}>
          {lang === 'bn' ? 'বই ও চলচ্চিত্র পর্যালোচনা' : 'Book & Movie Reviews'}
        </h1>
        <p className={`text-sm text-[#111111]/75 dark:text-[#F7F4ED]/75 max-w-2xl ${lang === 'bn' ? 'font-bn' : 'leading-relaxed'}`}>
          {lang === 'bn'
            ? 'এখানে কোনো কৃত্রিম রেটিং বা বানানো মতামত দেওয়া হয়নি। src/data/reviews.ts থেকে আপনার নিজস্ব বই ও চলচ্চিত্র পর্যালোচনা যুক্ত করুন।'
            : 'No ratings or personal opinions are fabricated. These structured templates in src/data/reviews.ts await your personal reading notes and film critiques.'}
        </p>
      </header>

      {/* BOOK REVIEWS SECTION */}
      <section className="space-y-6">
        <div className="flex items-center gap-2.5 border-b border-[#E5E5E5] dark:border-[#262626] pb-3">
          <BookOpen className="w-5 h-5 text-[#B89B5E]" aria-hidden="true" />
          <h2 className={`font-editorial text-2xl font-semibold ${lang === 'bn' ? 'font-bn-serif' : ''}`}>
            {lang === 'bn' ? 'বই পর্যালোচনা' : 'Book Reviews'}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {bookReviewsData.map((book) => {
            const relatedBooks = book.relatedBookIds
              .map((rid) => bookReviewsData.find((b) => b.id === rid))
              .filter((b): b is NonNullable<typeof b> => Boolean(b));

            return (
              <article
                key={book.id}
                id={book.id}
                className="border border-[#E5E5E5] dark:border-[#262626] bg-[#FFFFFF]/70 dark:bg-[#161616] p-6 sm:p-7 space-y-5"
              >
                <div className="flex items-start gap-5">
                  <div
                    className={`w-24 h-32 shrink-0 p-3 flex flex-col justify-between border border-[#B89B5E]/40 text-[#F7F4ED] ${
                      book.coverAccent === 'navy'
                        ? 'bg-[#14213D]'
                        : book.coverAccent === 'gold'
                          ? 'bg-[#B89B5E] text-[#111111]'
                          : 'bg-[#111111]'
                    }`}
                  >
                    <span className="text-[9px] uppercase tracking-widest opacity-75">Book</span>
                    <span className="font-editorial text-xs leading-tight line-clamp-3">
                      {book.title[lang]}
                    </span>
                    <span className="text-[9px] opacity-70 truncate">{book.bookAuthor}</span>
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs text-[#111111]/60 dark:text-[#F7F4ED]/60 tabular-nums">
                      <span className="text-[#B89B5E] font-medium">{book.genre[lang]}</span> · {book.reviewDate}
                    </p>
                    <h3 className={`font-editorial text-xl font-semibold ${lang === 'bn' ? 'font-bn-serif' : ''}`}>
                      {book.title[lang]}
                    </h3>
                    <p className="text-xs font-medium text-[#14213D] dark:text-[#B89B5E]">
                      {book.reviewTitle[lang]}
                    </p>
                    <p className="text-xs text-[#111111]/75 dark:text-[#F7F4ED]/75">
                      <strong>{lang === 'bn' ? 'লেখক:' : 'Author:'}</strong> {book.bookAuthor}
                    </p>
                    <p className="text-xs text-[#111111]/65 dark:text-[#F7F4ED]/65">
                      <strong>{lang === 'bn' ? 'ব্যক্তিগত রেটিং:' : 'Personal Rating:'}</strong>{' '}
                      {book.rating !== null
                        ? `${book.rating} / 5`
                        : lang === 'bn'
                          ? 'এখনো নির্ধারিত হয়নি'
                          : 'Not yet supplied'}
                    </p>
                  </div>
                </div>

                <div className="space-y-3 pt-2 border-t border-[#E5E5E5] dark:border-[#262626]">
                  <p className={`text-sm font-medium text-[#111111] dark:text-[#F7F4ED] ${lang === 'bn' ? 'font-bn' : 'leading-relaxed'}`}>
                    {book.summary[lang]}
                  </p>
                  <p className={`text-sm text-[#111111]/75 dark:text-[#F7F4ED]/75 ${lang === 'bn' ? 'font-bn' : 'leading-relaxed'}`}>
                    {book.fullReview[lang]}
                  </p>
                </div>

                <div className="space-y-2 pt-3 border-t border-[#E5E5E5] dark:border-[#262626]">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#B89B5E]">
                    {lang === 'bn' ? 'মূল শিক্ষা ও পর্যবেক্ষণ' : 'Key Takeaways'}
                  </h4>
                  <ul className="space-y-1.5 text-xs text-[#111111]/80 dark:text-[#F7F4ED]/80">
                    {book.keyTakeaways.map((tk, i) => (
                      <li key={i} className={lang === 'bn' ? 'font-bn' : ''}>
                        · {tk[lang]}
                      </li>
                    ))}
                  </ul>
                </div>

                {relatedBooks.length > 0 && (
                  <div className="pt-3 border-t border-[#E5E5E5] dark:border-[#262626] text-xs space-y-1">
                    <span className="font-semibold text-[#111111]/65 dark:text-[#F7F4ED]/65">
                      {lang === 'bn' ? 'সম্পর্কিত বই:' : 'Related Books:'}
                    </span>
                    <div className="flex flex-wrap gap-3">
                      {relatedBooks.map((rel) => (
                        <a
                          key={rel.id}
                          href={`#${rel.id}`}
                          className="text-[#14213D] dark:text-[#B89B5E] hover:underline"
                        >
                          {rel.title[lang]}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {/* MOVIE REVIEWS SECTION */}
      <section className="space-y-6 pt-6 border-t border-[#E5E5E5] dark:border-[#262626]">
        <div className="flex items-center gap-2.5 border-b border-[#E5E5E5] dark:border-[#262626] pb-3">
          <Film className="w-5 h-5 text-[#B89B5E]" aria-hidden="true" />
          <h2 className={`font-editorial text-2xl font-semibold ${lang === 'bn' ? 'font-bn-serif' : ''}`}>
            {lang === 'bn' ? 'চলচ্চিত্র পর্যালোচনা' : 'Movie Reviews'}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {movieReviewsData.map((movie) => {
            const isSpoilerOpen = Boolean(revealedSpoilers[movie.id]);
            const relatedMovies = movie.relatedReviewIds
              .map((rid) => movieReviewsData.find((m) => m.id === rid))
              .filter((m): m is NonNullable<typeof m> => Boolean(m));

            return (
              <article
                key={movie.id}
                id={movie.id}
                className="border border-[#E5E5E5] dark:border-[#262626] bg-[#FFFFFF]/70 dark:bg-[#161616] p-6 sm:p-7 space-y-5"
              >
                <div className="flex items-start gap-5">
                  <div className="w-24 h-32 shrink-0 p-3 flex flex-col justify-between border border-[#B89B5E]/40 bg-[#111111] text-[#F7F4ED]">
                    <span className="text-[9px] uppercase tracking-widest text-[#B89B5E]">
                      Cinema
                    </span>
                    <span className="font-editorial text-xs leading-tight line-clamp-3">
                      {movie.title[lang]}
                    </span>
                    <span className="text-[9px] opacity-70">{movie.releaseYear}</span>
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs text-[#111111]/60 dark:text-[#F7F4ED]/60 tabular-nums">
                      <span className="text-[#B89B5E] font-medium">{movie.genre[lang]}</span> · {movie.releaseYear}
                    </p>
                    <h3 className={`font-editorial text-xl font-semibold ${lang === 'bn' ? 'font-bn-serif' : ''}`}>
                      {movie.title[lang]}
                    </h3>
                    <p className="text-xs font-medium text-[#14213D] dark:text-[#B89B5E]">
                      {movie.reviewTitle[lang]}
                    </p>
                    <p className="text-xs text-[#111111]/75 dark:text-[#F7F4ED]/75">
                      <strong>{lang === 'bn' ? 'পরিচালক:' : 'Director:'}</strong> {movie.director}
                    </p>
                    <p className="text-xs text-[#111111]/65 dark:text-[#F7F4ED]/65">
                      <strong>{lang === 'bn' ? 'ব্যক্তিগত রেটিং:' : 'Personal Rating:'}</strong>{' '}
                      {movie.rating !== null
                        ? `${movie.rating} / 5`
                        : lang === 'bn'
                          ? 'এখনো নির্ধারিত হয়নি'
                          : 'Not yet supplied'}
                    </p>
                  </div>
                </div>

                <div className="space-y-3 pt-2 border-t border-[#E5E5E5] dark:border-[#262626]">
                  <p className={`text-sm font-medium ${lang === 'bn' ? 'font-bn' : 'leading-relaxed'}`}>
                    {movie.summary[lang]}
                  </p>
                  <p className={`text-sm text-[#111111]/75 dark:text-[#F7F4ED]/75 ${lang === 'bn' ? 'font-bn' : 'leading-relaxed'}`}>
                    {movie.fullReview[lang]}
                  </p>
                </div>

                <div className="p-4 border border-[#E5E5E5] dark:border-[#2A2A2A] bg-[#EFECE4]/60 dark:bg-[#111111] space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#14213D] dark:text-[#B89B5E]">
                      {movie.hasSpoilers
                        ? lang === 'bn'
                          ? 'স্পয়লার সতর্কতা'
                          : 'Spoiler Warning'
                        : lang === 'bn'
                          ? 'স্পয়লারমুক্ত আলোচনা'
                          : 'Spoiler-Free Review'}
                    </span>
                    {movie.hasSpoilers && (
                      <button
                        type="button"
                        onClick={() => toggleSpoiler(movie.id)}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium border border-[#111111]/20 dark:border-[#F7F4ED]/20 hover:border-[#B89B5E] cursor-pointer"
                      >
                        {isSpoilerOpen ? (
                          <>
                            <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{lang === 'bn' ? 'লুকান' : 'Hide Notes'}</span>
                          </>
                        ) : (
                          <>
                            <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{lang === 'bn' ? 'স্পয়লার নোট দেখুন' : 'Reveal Spoiler Notes'}</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>
                  {(!movie.hasSpoilers || isSpoilerOpen) && (
                    <p className={`text-xs text-[#111111]/75 dark:text-[#F7F4ED]/75 ${lang === 'bn' ? 'font-bn' : 'leading-relaxed'}`}>
                      {movie.spoilerNote[lang]}
                    </p>
                  )}
                </div>

                {relatedMovies.length > 0 && (
                  <div className="pt-3 border-t border-[#E5E5E5] dark:border-[#262626] text-xs space-y-1">
                    <span className="font-semibold text-[#111111]/65 dark:text-[#F7F4ED]/65">
                      {lang === 'bn' ? 'সম্পর্কিত চলচ্চিত্র রিভিউ:' : 'Related Movie Reviews:'}
                    </span>
                    <div className="flex flex-wrap gap-3">
                      {relatedMovies.map((rel) => (
                        <a
                          key={rel.id}
                          href={`#${rel.id}`}
                          className="text-[#14213D] dark:text-[#B89B5E] hover:underline"
                        >
                          {rel.title[lang]}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};
