interface Props {
  children: React.ReactNode;
}
const Layout = ({ children }: Props) => {
  return (
    <div className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-white via-green-50 to-emerald-100/70 p-4 sm:p-6 md:p-10">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 -left-32 size-96 rounded-full bg-green-300/30 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 -bottom-32 size-96 rounded-full bg-emerald-200/40 blur-3xl"
      />
      <div className="relative w-full max-w-md lg:max-w-5xl">{children}</div>
    </div>
  );
};

export default Layout;
