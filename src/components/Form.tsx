import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { FormEvent } from "react";

type Quote = { author: string; text: string };
type FormProps = { onAddQuote: (quote: Quote) => void; onReset: () => void };

export default function Form({ onAddQuote, onReset }: FormProps) {
  return (
    <div className="flex flex-1 flex-col items-center mx-auto w-4/5 md:w-3/5 lg:w-3/4">
      <form
        autoComplete="off"
        className="flex flex-col w-full flex-1 gap-4"
        id="quote-store"
        onSubmit={(e: FormEvent<HTMLFormElement>) => {
          e.preventDefault();
          const author = (
            document.getElementById("author-input") as HTMLInputElement
          ).value.trim();
          const text = (
            document.getElementById("quote-input") as HTMLInputElement
          ).value.trim();
          if (!author || !text) return;
          onAddQuote({ author, text });
          (document.getElementById("quote-store") as HTMLFormElement).reset();
        }}
      >
        <div id="fill-author" className=" w-full">
          <Input
            type="text"
            name="author"
            className="flex-1 h-full bg-gradient-to-r from-slate-300/60 to-slate-200/60"
            id="author-input"
            placeholder="Entrez l'auteur..."
          />
        </div>
        <div id="fill-text" className="flex-1 w-full">
          <Input
            type="text"
            name="quote"
            className="flex-1 h-full bg-gradient-to-r from-slate-300/60 to-slate-200/60"
            id="quote-input"
            placeholder="Entrez la citation..."
          />
        </div>
        <Button
          type="submit"
          size="lg"
          variant="outline"
          className="icon-lg bg-green-100"
        >
          Ajoutez votre citation !
        </Button>
      </form>
      <Button
        className="mb-5 mt-5 bg-red-100"
        variant="outline"
        size="lg"
        onClick={onReset}
      >
        🚨 Effacer les citations 🚨
      </Button>
    </div>
  );
}
