/**
 * Constrains content to the architectural editorial grid width with consistent gutters.
 */
export function GridContainer({ children, className = '', as: Component = 'div' }) {
  return (
    <Component
      className={`mx-auto w-full max-w-[var(--spacing-container)] px-5 sm:px-8 lg:px-12 ${className}`}
    >
      {children}
    </Component>
  );
}
