
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Function to format numbers into a more compact form (e.g., 1200 -> 1.2k)
export const formatCompactNumber = (number: number) => {
  if (number < 1000) {
    return number.toString();
  }
  const formatter = new Intl.NumberFormat('en', {
    notation: 'compact',
    compactDisplay: 'short',
  });
  return formatter.format(number);
};
