// Russel - Created Card that shows the Percent, Latest Acquisition Date (Refill), and Nearest Expiry Date.
// Lea - Fixed labels for clearer message + bug fix on the filtering the nearest expiry date + last acquisition date

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SerializedItem } from "@/lib/mongo/pantry";

interface CardComponentProps {
  data: SerializedItem[];
}

interface DataItem {
    acquisition_date: string;
    expiry_date: string;
}

export function CardComponent({ data }: CardComponentProps) {
  // Charles David Vivas - Quantity Total instead of Percentage
  const quantityArray = data.map((item) => item.quantity);
  const sum = quantityArray.reduce((next, number) => {
    return next + number;
  }, 0);
  // -------------------------------------------------

  const latestExpiry =
    data.length! > 0
      ? data.reduce((latest, current) =>
          new Date(current.expiry_date).getTime() <
          new Date(latest.expiry_date).getTime()
            ? current
            : latest,
        ).expiry_date
      : "N/A";

  const latestAcquisition =
    data.length! > 0
      ? data.reduce((latest, current) =>
          new Date(current.acquisition_date).getTime() <
          new Date(latest.acquisition_date).getTime()
            ? current
            : latest,
        ).acquisition_date
      : "N/A";

  const cardsData = [
    { id: 1, title: "Total Pantry Items", value: sum },
    { id: 2, title: "Earliest Expiration Date", value: latestExpiry },
    { id: 3, title: "Latest Acquisition Date", value: latestAcquisition },
  ];

  return (
    <div className="grid grid-cols-3 gap-4 md:grid-cols-3 md:gap-4">
      {cardsData.map((item) => (
        <Card
          key={item.id}
          className="dark:bg-accent-11 dark:border-accent-7 flex h-full min-h-0 w-full min-w-0 flex-col gap-2.5 rounded-xl border text-center"
        >
          <CardHeader className="pb-1">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {item.title}
            </CardTitle>
          </CardHeader>
          <CardContent className="flex min-h-0 flex-1 flex-col justify-center text-lg font-bold [&_[data-slot=card]]:border-0 [&_[data-slot=card]]:bg-transparent [&_[data-slot=card]]:p-0">
            {item.value}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
