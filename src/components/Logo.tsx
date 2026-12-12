import avatar from "@/assets/avatar.jpg";

/** Round photo avatar used in the navbar and footer. */
const Logo = () => (
  <span className="relative inline-flex h-10 w-10 shrink-0">
    <img
      src={avatar}
      alt=""
      width={40}
      height={40}
      decoding="async"
      className="h-full w-full rounded-full object-cover ring-2 ring-primary/70 shadow-soft"
    />
    <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-card bg-[hsl(var(--warm))]" />
  </span>
);

export default Logo;
