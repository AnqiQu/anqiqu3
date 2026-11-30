// Renders the favicon <link> in JSX so the href stays origin-relative. Next's
// metadata.icons (and the app/icon.svg convention) resolve against metadataBase
// in this setup, which would point every environment at the production domain.
// React 19 hoists this <link> into <head>; scope it per page so each section can
// use the signet in its own palette.
export function Favicon({ href }: { href: string }) {
  return <link rel="icon" type="image/png" sizes="128x128" href={href} />;
}
