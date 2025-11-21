import { useEffect, useState } from "react";
import Header from "./components/Header";
import Form from "./components/Form";
import Quotes from "./components/Quotes";

type Quote = { author: string; text: string };

function App() {
  const [quotes, setQuotes] = useState(() => {
    return (
      JSON.parse(localStorage.getItem("quotes") ?? "[]") || [
        {
          author: "Maëlle",
          text: "C'est une Saxo, on est en France !",
        },
        {
          author: "Simone de Beauvoir",
          text: "On ne naît pas femme, on le devient.",
        },
      ]
    );
  });

  useEffect(() => {
    localStorage.setItem("quotes", JSON.stringify(quotes));
  }, [quotes]);

  const addQuote = (quote: Quote) => {
    setQuotes((prev: Quote[]) => [...prev, quote]);
  };

  const resetQuotes = () => setQuotes(quotes.slice(0, 2));

  return (
    <>
      <div className="bg-[url('/src/img/quote-app-background.jpg')] bg-no-repeat bg-cover flex flex-col items-center h-screen min-h-0 text-xl">
        <Header count={quotes.length} />
        <Quotes quotes={quotes} onReset={resetQuotes} />
        <Form onAddQuote={addQuote} onReset={resetQuotes} />
      </div>
    </>
  );
}

export default App;
