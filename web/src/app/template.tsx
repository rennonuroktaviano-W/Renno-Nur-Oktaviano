/** Tiga jalur melintas menutup layar setiap kali berpindah halaman. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div aria-hidden="true" className="page-wipe">
        <span />
        <span />
        <span />
      </div>
      {children}
    </>
  );
}
