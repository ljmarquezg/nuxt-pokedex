import type { AlertType } from "./alertTypes";

export const alertClasses: Record<AlertType, string> = {
  'success': 'bg-green-100 text-green-800 border-green-500',
  'error': 'bg-red-100 text-red-800 border-red-500 color-white',
  'warning': 'bg-yellow-100 text-yellow-800 border-yellow-500',
  'info': 'bg-blue-100 text-blue-800 border-blue-500',
  'default': 'bg-gary-100 text-gary-800 border-gary-500',
}