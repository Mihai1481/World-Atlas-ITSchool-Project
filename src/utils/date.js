export default function getFormattedData() {
  const currentDate = new Date();
  const year = currentDate.getFullYear();

  return `${year}`;
}
