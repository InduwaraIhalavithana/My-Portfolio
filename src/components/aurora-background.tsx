// Three soft colour blobs that drift behind the whole page; pure CSS (see .aurora in globals.css).
export function AuroraBackground() {
  return (
    <div aria-hidden className="aurora">
      <i />
      <i />
      <i />
    </div>
  );
}
