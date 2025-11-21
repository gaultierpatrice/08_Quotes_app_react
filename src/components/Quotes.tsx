import { Card, CardContent, CardTitle } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
type Quote = {
  text: string;
  author: string;
};

type QuotesProps = {
  quotes: Quote[];
  onReset?: () => void;
  className?: string;
};

export default function Quotes({ quotes, className }: QuotesProps) {
  return (
    <div className={className ?? "flex-1 h-full"}>
      <Carousel className="w-3/5 mx-auto h-full">
        <CarouselContent>
          {quotes.map((q: Quote, i) => {
            const normalizedAuthor =
              q.author.charAt(0).toUpperCase() + q.author.slice(1);
            const normalizedText =
              q.text.charAt(0).toUpperCase() + q.text.slice(1);
            return (
              <CarouselItem key={i}>
                <Card className=" mt-15 bg-gradient-to-r from-slate-300/60 to-slate-200/60">
                  <CardContent className="p-4">“{normalizedText}”</CardContent>
                  <CardTitle className="italic pl-20 pb-4">
                    {normalizedAuthor}
                  </CardTitle>
                </Card>
              </CarouselItem>
            );
          })}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  );
}
