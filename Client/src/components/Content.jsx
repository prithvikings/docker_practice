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
    },
    {
      id: "4",
      title: "Go for a run",
      description: "Complete a 5k run in the park before dinner.",
    },
    {
      id: "5",
      title: "Pay electricity bill",
      description:
        "Log in to the utility website and pay the outstanding bill.",
    },
    {
      id: "6",
      title: "Clean the garage",
      description: "Organize tools, sweep the floor, and take out the trash.",
    },
    {
      id: "7",
      title: "Read 'Dune'",
      description: "Read at least three chapters of the book before bedtime.",
    },
    {
      id: "8",
      title: "Update resume",
      description:
        "Add new project experience and skills to my professional resume.",
    },
    {
      id: "9",
      title: "Water the plants",
      description: "Water all indoor and outdoor plants, especially the basil.",
    },
    {
      id: "10",
      title: "Plan weekend trip",
      description:
        "Research hiking trails and book accommodation for the weekend getaway.",
    },
    {
      id: "11",
      title: "Write a blog post",
      description:
        "Draft a new blog post on modern web development frameworks.",
    },
    {
      id: "12",
      title: "Repair leaky faucet",
      description:
        "Get a wrench and some sealant to fix the kitchen sink faucet.",
    },
    {
      id: "13",
      title: "Practice guitar",
      description: "Spend 30 minutes practicing scales and a new song.",
    },
    {
      id: "14",
      title: "Research new laptop",
      description:
        "Compare specs and prices of the latest MacBook and Dell XPS models.",
    },
    {
      id: "15",
      title: "Call mom",
      description: "Catch up with mom and check in on how she is doing.",
    },
    {
      id: "16",
      title: "Organize digital photos",
      description:
        "Sort and tag all photos from the summer vacation into new folders.",
    },
    {
      id: "17",
      title: "Change bed sheets",
      description: "Wash and replace all bed linens and pillowcases.",
    },
    {
      id: "18",
      title: "Return library book",
      description: "Drop off the overdue book 'Sapiens' at the public library.",
    },
    {
      id: "19",
      title: "Mow the lawn",
      description: "Cut the grass in the front and back yards before it rains.",
    },
    {
      id: "20",
      title: "Bake a cake",
      description:
        "Find a good recipe and bake a chocolate cake for the party.",
    },
    {
      id: "21",
      title: "Review project brief",
      description:
        "Go over the new project brief from the client and note key requirements.",
    },
    {
      id: "22",
      title: "Exercise the dog",
      description: "Take Max for a long walk in the neighborhood.",
    },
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
