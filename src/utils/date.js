export function getFormattedData(dataString) {
  const currentDate = new Date(dataString);
  let month = currentDate.getMonth();
  month += 1;
  let day = currentDate.getDay();
  let year = currentDate.getFullYear();

  if (day < 10) {
    day = "0" + day;
  }

  if (month < 10) {
    month = "0" + month;
  }
  return `${day}/${month}/${year}`;
}
