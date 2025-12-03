import React from "react";
import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

const Card: React.FC<CardProps> = ({ className, children, ...props }) => {
  return (
    <div
      className={cn(
        "bg-background-secondary border border-gray-800 rounded-xl p-6 transition-all duration-200 hover:border-primary/30",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;

