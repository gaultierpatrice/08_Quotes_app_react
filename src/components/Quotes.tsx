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
  onReset: () => void;
};

export default function Quotes({ quotes }: QuotesProps) {
  return (
    <Carousel className="w-full max-w-3xs mb-5 mx-auto mb-10 md:max-w-sm">
      <CarouselContent>
        {quotes.map((q: Quote, i) => (
          <CarouselItem key={i}>
            <Card>
              <CardContent className="p-4">“{q.text}”</CardContent>
              <CardTitle className="italic pl-20 pb-4">{q.author}</CardTitle>
            </Card>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
}
