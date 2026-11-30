import type { ReactNode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import App from "./App";

const Router = ({ children }: { children: ReactNode }) => (
  <StaticRouter location="/">{children}</StaticRouter>
);

/** Build-time render of the home page, used by scripts/prerender.mjs. */
export const render = () => renderToString(<App Router={Router} />);
