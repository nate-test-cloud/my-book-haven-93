import { Star } from "lucide-react";

interface BookCardProps {
  cover: string;
  title: string;
  author: string;
  rating: number;
}

const BookCard = ({ cover, title, author, rating }: BookCardProps) => {
  return (
    <div className="group card-hover bg-card rounded-2xl overflow-hidden shadow-sm border border-border/50 cursor-pointer">
      <div className="aspect-[2/3] overflow-hidden">
        <img
          src={cover}
          alt={title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-4 space-y-1.5">
        <h3 className="font-semibold text-card-foreground text-sm leading-tight line-clamp-1">
          {title}
        </h3>
        <p className="text-muted-foreground text-xs">{author}</p>
        <div className="flex items-center gap-0.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`h-3.5 w-3.5 ${
                i < rating
                  ? "fill-star text-star"
                  : "fill-muted text-muted"
              }`}
            />
          ))}
          <span className="text-xs text-muted-foreground ml-1">{rating}.0</span>
        </div>
      </div>
    </div>
  );
};

export default BookCard;
