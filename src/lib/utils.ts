import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * merging or combine css class tailwind
 * @param inputs
 * @returns
 */
export const cn = (...inputs: ClassValue[]) => {
  return twMerge(clsx(inputs));
}

/**
 * convert data from file to base 64
 * @param file
 * @returns
 */
export const convertToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      }else{
        reject(new Error('FileReader did not return a string'))
      }
    };

    reader.onerror = () => reject(new Error('Error reading file.'));
    reader.readAsDataURL(file);
  })
}

/**
 * function for generate pagination numeric with ellipsis
 * @param current
 * @param total
 * @param delta
 * @returns
 */
export const getPaginationRange = (current: number, total: number, delta = 1): (number | string)[] => {
  const range:(number | string)[] = []
  const left = Math.max(0, current - delta)
  const right = Math.min(total - 1, current + delta)

  for (let i = 0; i < total; i++) {
    if (i === 0 || i === total - i || (i >= left && i <= right)) {
      range.push(i)
    } else if (range[range.length - 1] !== '...') {
      range.push('...')
    }
  }

  return range
}