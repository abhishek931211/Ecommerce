interface StarRatingProps {
    rating: number
  }
  
  export default function StarRating({ rating }: StarRatingProps) {
    return (
      <div className="flex items-center gap-1">
        {[...Array(5)].map((_, i) => (
          <span key={i} className={`text-lg ${i < Math.floor(rating) ? "text-accent" : "text-muted"}`}>
            ★
          </span>
        ))}
        <span className="text-xs text-foreground ml-1">({rating.toFixed(1)})</span>
      </div>
    )
  }
  