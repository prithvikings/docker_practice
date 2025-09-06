import React from "react";
import { Card, CardContent, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
export const Content = () => {
  const data = [
    {
      id: "1",
      title: "Buy groceries",
      description: "Milk, eggs, bread, cheese, and a bag of apples.",
    },
    {
      id: "2",
      title: "Finish quarterly report",
      description:
        "Finalize the Q3 performance report and submit it to the manager.",
    },
    {
      id: "3",
      title: "Schedule a dentist appointment",
      description:
        "Call the dentist's office to book a check-up for next month.",
    }
  ];
  return (
    <div className="flex flex-col md:flex-wrap md:flex-row items-center gap-4 bg-zinc-400 shadow-md p-4 rounded-lg text-white w-full">
      {data.map((item) => {
        return (
          <div className="w-1/5 p-4 bg-gray-700 rounded-lg shadow-md h-48 flex flex-col justify-between">
            <div className="flex flex-col gap-2">
              <h1 className="text-lg font-bold">{item.title}</h1>
              <p className="text-accent font-medium">{item.description}</p>
            </div>

            <div className="flex gap-2">
              <Button
                className="w-1/2  hover:cursor-pointer hover:bg-gray-200"
                variant="secondary"
              >
                Edit
              </Button>
              <Button
                className="w-1/2 hover:cursor-pointer hover:bg-red-700"
                variant="destructive"
              >
                Delete
              </Button>
            </div>
          </div>
        );
      })}
    </div>
  );
};
