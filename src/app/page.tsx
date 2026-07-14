export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-col items-center gap-4 text-center">
        <h1 className="text-5xl font-semibold tracking-tight text-black dark:text-zinc-50">
          Hello World
        </h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">
          Next.js on Windows Server
        </p>
      </main>
    </div>
  );
}
