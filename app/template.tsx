/**
 * Remounts on every route change, replaying a soft CSS entrance so page
 * navigations feel composed. CSS keyframes (not JS) keep it no-JS safe.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
