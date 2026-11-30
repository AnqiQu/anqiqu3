import Link from "next/link";
import { Favicon } from "../components/favicon";
import { manifestoArticles, writingArticles, type Section } from "./content";
import { ReadingThemeToggle } from "./theme-toggle";
import "./writings.css";

// Apply the saved reading theme before the page paints on a fresh navigation.
const readingThemeScript = `try { if (localStorage.getItem("anqi-reading-theme") === "dark") document.documentElement.dataset.wrTheme = "dark"; } catch {}`;

export type ActiveNav = { section: "research" | Section; slug?: string };

function navClass(isActive: boolean): string | undefined {
  return isActive ? "wr-link is-active" : "wr-link";
}

// The left-hand contents tree, shared by every page in the section. On desktop
// it is always visible; on mobile it folds behind the Contents control.
function ContentsTree({ active }: { active: ActiveNav }) {
  return (
    <ul className="wr-tree">
      <li>
        <Link href="/research" className={navClass(active.section === "research")}>
          Research
        </Link>
        <ul className="wr-subtree">
          <li>
            <Link href="/research" className={navClass(active.section === "research")}>
              Research
            </Link>
          </li>
        </ul>
      </li>

      <li>
        <Link
          href="/writing"
          className={navClass(active.section === "writing" && !active.slug)}
        >
          Writing
        </Link>
        {writingArticles.length > 0 && (
          <ul className="wr-subtree">
            {writingArticles.map((a) => (
              <li key={a.slug}>
                <Link
                  href={`/writing/${a.slug}`}
                  className={navClass(active.section === "writing" && active.slug === a.slug)}
                >
                  {a.title}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </li>

      <li>
        <Link
          href="/manifesto"
          className={navClass(active.section === "manifesto" && !active.slug)}
        >
          Manifesto
        </Link>
        {manifestoArticles.length > 0 && (
          <ul className="wr-subtree">
            {manifestoArticles.map((a) => (
              <li key={a.slug}>
                <Link
                  href={`/manifesto/${a.slug}`}
                  className={navClass(active.section === "manifesto" && active.slug === a.slug)}
                >
                  {a.title}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </li>
    </ul>
  );
}

export function WritingsShell({
  active,
  children,
}: {
  active: ActiveNav;
  children: React.ReactNode;
}) {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: readingThemeScript }} />
      <div className="wr-root">
        <Favicon href="/writing-favicon.png?v=circle" />
        <aside className="wr-sidebar">
          <Link href="/sandbox" className="wr-back" aria-label="Back to the sandbox">
            <span className="wr-back-arrow" aria-hidden="true">
              ←
            </span>
            <span className="wr-back-label">Sandbox</span>
          </Link>

          {/* Always visible on desktop (CSS); a pure-CSS fold on mobile via the
              hidden checkbox + label toggle. */}
          <input type="checkbox" id="wr-nav-toggle" className="wr-nav-checkbox" />
          <label htmlFor="wr-nav-toggle" className="wr-nav-summary">
            Contents
          </label>
          <nav className="wr-nav-body" aria-label="Writing contents">
            <ContentsTree active={active} />
            <ReadingThemeToggle />
          </nav>
        </aside>

        <main className="wr-main">{children}</main>
      </div>
    </>
  );
}
