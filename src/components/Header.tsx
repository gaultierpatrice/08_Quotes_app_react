export default function Header({ count }: { count: number }) {
  return (
    <div className="flex flex-col items-center flex-1 justify-center font-medium">
      {" "}
      <h1 className="flex-1 text-3xl font-semibold mt-5 ">
        Mes citations en ligne
      </h1>
      <h2 className="flex-1 text-xl p-5 justify-center items-center">
        Gestionnaire de citations, où que vous soyez !
      </h2>
      <h3 className="flex-1">
        <span>{count}</span> citations en ce moment sur le site .
      </h3>
    </div>
  );
}
