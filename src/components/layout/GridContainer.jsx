/**
 * Constrains content to the architectural editorial grid width with consistent gutters.
 */
export function GridContainer({ children, className = '', as: Component = 'div' }) {
  return (
    <Component
      className={`mx-auto w-full max-w-[var(--spacing-container)] px-4 sm:px-6 lg:px-10 ${className}`}
    >
      {children}
    </Component>
  );
}
