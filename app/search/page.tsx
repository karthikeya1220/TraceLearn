import type { Metadata } from "next";
import { PageFrame } from "@/components/layout/page-frame";
import { SiteHeader } from "@/components/layout/site-header";
import { SearchForm } from "@/components/search/search-form";
import { SearchResults } from "@/components/search/search-results";
import { SearchSuggestions } from "@/components/search/search-suggestions";
import { MAX_QUERY_LENGTH, SORTS, type SearchSort } from "@/lib/search/types";
import { SEARCH_QUERY_PARAM, SEARCH_SORT_PARAM } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Search",
  description: "Search every lesson and video moment on TraceLearn in plain English.",
};

function firstValue(value: string | string[] | undefined) {
  return (Array.isArray(value) ? value[0] : value) ?? "";
}

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;

  const query = firstValue(params[SEARCH_QUERY_PARAM]).trim().slice(0, MAX_QUERY_LENGTH);
  const sortParam = firstValue(params[SEARCH_SORT_PARAM]);
  const sort: SearchSort = SORTS.find((option) => option === sortParam) ?? "relevance";

  // Keyed on the query so the field always reflects the URL after a new search.
  const searchField = (
    <SearchForm
      key={query}
      id="search-page-input"
      defaultValue={query}
      label="Search lessons"
      placeholder="Search lessons"
      className="mx-auto mt-8 w-full max-w-xl"
    />
  );

  return (
    <PageFrame>
      <SiteHeader />

      <main className="flex flex-1 flex-col px-6 pt-10 pb-16 sm:px-8">
        <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col">
          <div className="flex flex-col items-center text-center">
            <p className="kicker">Search results</p>

            <h1 className="mt-4 max-w-[24ch] text-display-2 text-neutral-900 sm:text-display-1">
              {query ? (
                <>
                  Results for <span className="text-accent">&ldquo;{query}&rdquo;</span>
                </>
              ) : (
                <>Search your learning</>
              )}
            </h1>

            {!query && (
              <p className="mt-4 max-w-lg text-body-lg text-neutral-600">
                Ask in plain English and TraceLearn finds the exact lesson and moment.
              </p>
            )}
          </div>

          {query ? (
            // Keyed so a new query or sort remounts into the loading state rather than showing the
            // previous results while the next search runs.
            <SearchResults
              key={`${query}|${sort}`}
              query={query}
              sort={sort}
              searchField={searchField}
            />
          ) : (
            <div className="flex flex-col items-center">
              {searchField}
              <SearchSuggestions variant="page" className="mt-6 justify-center" />
            </div>
          )}
        </div>
      </main>
    </PageFrame>
  );
}
