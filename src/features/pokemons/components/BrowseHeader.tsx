export function BrowseHeader() {
  return (
    <header className="sticky top-0 z-10 border-b-4 border-border bg-[#FFDE00] px-4 py-3">
      <div className="flex items-center justify-between max-w-3xl mx-auto w-full">
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-full border-2 border-border bg-white">
            <div className="size-5 rounded-full border-2 border-border bg-red-500">
              <div className="mx-auto mt-[7px] h-[2px] w-full bg-border" />
            </div>
          </div>
          <h1 className="text-2xl font-heading tracking-tight text-black">
            POKÉDEX
          </h1>
        </div>
      </div>
    </header>
  )
}
