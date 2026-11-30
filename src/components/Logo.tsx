/** "AR" monogram tile used in the navbar and footer. */
const Logo = () => (
  <span className="relative inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl gradient-bg font-display text-sm font-extrabold text-primary-foreground shadow-soft">
    AR
    <span className="absolute bottom-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-[hsl(var(--warm))]" />
  </span>
);

export default Logo;
