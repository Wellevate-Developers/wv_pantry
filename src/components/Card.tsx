// Russel - Created the three cards above, which catches data for Percent, Expiration, and Refill Date.

import {
    Card,
    CardHeader,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardTitle,
} from "@/components/ui/card";

const cardsData = [
    { id: 1, content: "Percent" },
    { id: 2, content: "Expiration Date" },
    { id: 3, content: "Refill Date" },
];

export function CardComponent() {

    return (
        <div className="grid gap-4 grid-cols-3 md:gap-4 md:grid-cols-3">
            {cardsData.map((item) => (
                <Card
                    key={item.id}
                    className={`
                        dark:bg-accent-11 dark:border-accent-7 flex h-full
                        min-h-0 w-full min-w-0 flex-col gap-2.5 rounded-xl border text-center
                    `}
                >
                    <CardContent className={`
                        flex min-h-0 flex-1 flex-col [&_[data-slot=card]]:border-0
                        [&_[data-slot=card]]:bg-transparent [&_[data-slot=card]]:p-0
                    `}>
                        {item.content}
                    </CardContent>
                </Card>
            ))}
        </div>
    );

}

// Russel