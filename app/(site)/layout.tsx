/** Narrow reading column for the search, report and legal pages. The homepage is full width. */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return <main className="mx-auto max-w-3xl px-4 py-10">{children}</main>;
}
