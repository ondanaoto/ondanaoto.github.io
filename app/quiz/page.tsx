"use client";

import { useState } from "react";
import { Button } from "@/app/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/app/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/app/components/ui/radio-group";
import { Label } from "@/app/components/ui/label";

// Sample quiz data
const quizData = {
  question: "What is the capital of Japan?",
  options: ["Tokyo", "Kyoto", "Osaka", "Yokohama"],
  correctAnswer: "Tokyo",
};

export default function QuizInterface() {
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const handleSubmit = () => {
    if (selectedAnswer) {
      setIsSubmitted(true);
      setIsCorrect(selectedAnswer === quizData.correctAnswer);
    }
  };

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle className="text-2xl font-bold">Quiz</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="mb-4 text-lg">{quizData.question}</p>
        <RadioGroup
          value={selectedAnswer || ""}
          onValueChange={setSelectedAnswer}
          className="space-y-2"
        >
          {quizData.options.map((option, index) => (
            <div key={index} className="flex items-center space-x-2">
              <RadioGroupItem value={option} id={`option-${index}`} />
              <Label htmlFor={`option-${index}`}>{option}</Label>
            </div>
          ))}
        </RadioGroup>
      </CardContent>
      <CardFooter className="flex flex-col items-start space-y-4">
        <Button
          onClick={handleSubmit}
          disabled={!selectedAnswer || isSubmitted}
        >
          submit
        </Button>
        {isSubmitted && (
          <p
            className={`text-lg font-semibold ${isCorrect ? "text-green-600" : "text-red-600"}`}
          >
            {isCorrect
              ? "Accurate!"
              : "Inaccurate. The answer is " + quizData.correctAnswer + "."}
          </p>
        )}
      </CardFooter>
    </Card>
  );
}
