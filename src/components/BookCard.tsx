import { Star } from "lucide-react";

interface BookCardProps {
  cover: string;
  title: string;
  author: string;
  rating: number;
}

const BookCard = ({ cover, title, author, rating }: BookCardProps) => {
  return (
    <div className="group card-hover bg-card rounded-2xl overflow-hidden shadow-sm border border-border/50 cursor-pointer transition-all duration-500 hover:shadow-xl hover:shadow-primary/10 hover:border-primary/30">
      <div className="aspect-[2/3] overflow-hidden relative">
        <img
          src={cover}
          alt={title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 transition-all duration-500">
          <span className="inline-block px-3 py-1.5 rounded-lg bg-primary text-primary-foreground text-xs font-semibold shadow-lg">
            View Details
          </span>
        </div>
      </div>
      <div className="p-4 space-y-1.5 transition-colors duration-300 group-hover:bg-primary/5">
        <h3 className="font-semibold text-card-foreground text-sm leading-tight line-clamp-1 transition-colors duration-300 group-hover:text-primary">
          {title}
        </h3>
        <p className="text-muted-foreground text-xs">{author}</p>
        <div className="flex items-center gap-0.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`h-3.5 w-3.5 transition-transform duration-300 ${
                i < rating
                  ? "fill-star text-star group-hover:scale-110"
                  : "fill-muted text-muted"
              }`}
              style={{ transitionDelay: `${i * 50}ms` }}
            />
          ))}
          <span className="text-xs text-muted-foreground ml-1">{rating}.0</span>
        </div>
      </div>
    </div>
  );
};

export default BookCard;
