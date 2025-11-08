import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Filter } from "lucide-react";

interface RestaurantFiltersProps {
  cuisineFilter: string;
  setCuisineFilter: (value: string) => void;
  sortBy: string;
  setSortBy: (value: string) => void;
}

const CUISINE_TYPES = [
  "Italian",
  "Chinese",
  "Mexican",
  "Japanese",
  "Indian",
  "Thai",
  "American",
  "Mediterranean",
  "French",
  "Korean",
  "Vietnamese",
  "Greek"
];

export function RestaurantFilters({
  cuisineFilter,
  setCuisineFilter,
  sortBy,
  setSortBy
}: RestaurantFiltersProps) {
  return (
    <div className="flex flex-wrap gap-4 items-center">
      <div className="flex items-center gap-2">
        <Filter className="h-4 w-4 text-muted-foreground" />
        <span className="text-sm font-medium text-foreground">Filters:</span>
      </div>
      
      <Select value={cuisineFilter} onValueChange={setCuisineFilter}>
        <SelectTrigger className="w-[140px]">
          <SelectValue placeholder="Cuisine" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Cuisines</SelectItem>
          {CUISINE_TYPES.map((cuisine) => (
            <SelectItem key={cuisine} value={cuisine}>
              {cuisine}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      
      <Select value={sortBy} onValueChange={setSortBy}>
        <SelectTrigger className="w-[140px]">
          <SelectValue placeholder="Sort by" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="rating">Rating</SelectItem>
          <SelectItem value="delivery_time">Delivery Time</SelectItem>
          <SelectItem value="delivery_fee">Delivery Fee</SelectItem>
          <SelectItem value="name">Name</SelectItem>
        </SelectContent>
      </Select>
      
      {(cuisineFilter && cuisineFilter !== "all" || sortBy !== "rating") && (
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            setCuisineFilter("all");
            setSortBy("rating");
          }}
        >
          Clear Filters
        </Button>
      )}
    </div>
  );
}