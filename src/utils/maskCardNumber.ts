export const maskCardNumber = (number: string): string => {
  if (!number) return '';

  const digits = number.replace(/\D/g, '')
  const last4 = digits.slice(-4);
  return `•••• •••• •••• ${last4}`;
};
