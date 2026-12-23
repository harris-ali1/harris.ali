export function SectionLabel({ children }) {
  return (
    <p className="section-label">
      <span className="wisp" aria-hidden="true" />
      <span className="section-label-line" aria-hidden="true" />
      {children}
    </p>
  );
}

// Four 14px gold L-shapes; place inside an element with class "framed".
export function Brackets() {
  return (
    <>
      <span className="bracket tl" aria-hidden="true" />
      <span className="bracket tr" aria-hidden="true" />
      <span className="bracket bl" aria-hidden="true" />
      <span className="bracket br" aria-hidden="true" />
    </>
  );
}