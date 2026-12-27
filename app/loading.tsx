import { SiteHeader } from "@/components/AppShell";

export default function Loading() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <div className="mx-auto w-full max-w-5xl px-5 pb-24 pt-12 sm:px-8">
        <div className="mb-10 flex flex-col gap-3">
          <div className="h-3 w-24 rounded skeleton" />
          <div className="h-9 w-64 rounded skeleton" />
          <div className="h-4 w-80 max-w-full rounded skeleton" />
        </div>
        <div className="flex flex-col gap-5">
          <div className="h-8 w-52 rounded skeleton" />
          <div className="h-16 w-full rounded skeleton" />
          <div className="h-16 w-full rounded skeleton" />
          <div className="h-16 w-full rounded skeleton" />
        </div>
      </div>
    </div>
  );
}
