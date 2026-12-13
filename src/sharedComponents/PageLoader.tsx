/**
 * Fallback while a lazily loaded page or demo chunk downloads. Reserves
 * height so the footer doesn't jump up and back down on slow connections.
 */
export default function PageLoader({ minHeight = '60vh' }: { minHeight?: string }) {
  return (
    <div className="page-loader" style={{ minHeight }} role="status" aria-live="polite">
      <span className="page-loader-bar" />
    </div>
  );
}
