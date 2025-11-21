export default function Header({ count }: { count: number }) {
  return (
    <div className="w-full max-w-4xl mx-auto px-4 flex flex-col items-center justify-center font-medium">
      <h1 className="text-3xl font-semibold mt-6 text-center">
        Quote on the Go
      </h1>
      <h2 className="text-xl p-5 text-center">
        Gestionnaire de citations, où que vous soyez !
      </h2>
      <h3 className="text-center">
        <span className="font-medium">{count}</span>
        <span className="opacity-80"> citations enregistrées</span>
      </h3>
    </div>
  );
}
