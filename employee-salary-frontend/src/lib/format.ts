export const formatCurrency = (value: number) => {
  return `₹${new Intl.NumberFormat("en-IN").format(value)}`;
};