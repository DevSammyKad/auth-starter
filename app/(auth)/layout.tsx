interface props {
  children: React.ReactNode;
}

export default function Layout({ children }: props) {
  return (
    <div className="bg-muted  flex min-svh flex-col items-center justify-center p-6 md:p-10 ">
      <div className="w-full max-w-md md:max-w-3xl">{children}</div>
    </div>
  );
}
