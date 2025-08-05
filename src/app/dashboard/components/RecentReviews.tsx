import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Star } from "lucide-react"

const reviews = [
    { name: "Sarah L.", rating: 5, comment: "The strawberries were incredibly fresh!", product: "Organic Strawberries" },
    { name: "Michael B.", rating: 5, comment: "Best sourdough bread I've ever had.", product: "Artisanal Sourdough" },
    { name: "Jessica P.", rating: 4, comment: "The eggs have amazing color and taste.", product: "Farm Fresh Eggs" },
    { name: "David C.", rating: 5, comment: "Heirloom tomatoes were perfect for my sauce.", product: "Heirloom Tomatoes" },
]

export function RecentReviews() {
  return (
    <Card>
        <CardHeader>
            <CardTitle>Recent Reviews</CardTitle>
            <CardDescription>What your customers are saying about your products.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
            {reviews.map((review, index) => (
                <div key={index} className="flex items-start gap-4">
                    <Avatar className="h-10 w-10 border">
                        <AvatarImage src={`https://i.pravatar.cc/150?u=${review.name}`} alt={review.name} data-ai-hint="person portrait" />
                        <AvatarFallback>{review.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                        <div className="flex items-center justify-between">
                            <p className="font-semibold">{review.name}</p>
                            <div className="flex items-center gap-0.5">
                                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                                <span className="text-sm font-bold">{review.rating.toFixed(1)}</span>
                            </div>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1 italic">"{review.comment}"</p>
                        <p className="text-xs text-muted-foreground mt-1">on <span className="font-medium text-primary">{review.product}</span></p>
                    </div>
                </div>
            ))}
        </CardContent>
    </Card>
  )
}