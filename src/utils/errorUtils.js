export default function errorStringing(error) {
  if (!error) return "";

  console.log(JSON.stringify(error, null, 2));

  return error.message ?? JSON.stringify(error);
}