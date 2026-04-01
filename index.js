const { program } = require('commander');
const fs = require('fs');

program
  .option('-i, --input <path>', 'шлях до файлу для читання (weather.json)')
  .option('-o, --output <path>', 'шлях до файлу для запису результату')
  .option('-d, --display', 'вивести результат у консоль');

program.parse(process.argv);
const options = program.opts();

if (!options.input) {
  console.error("Please, specify input file");
  process.exit(1);
}

if (!fs.existsSync(options.input)) {
  console.error("Cannot find input file");
  process.exit(1);
}

try {
  const rawData = fs.readFileSync(options.input, 'utf-8');
  const weatherData = JSON.parse(rawData);

  let result = weatherData; 

  const resultString = JSON.stringify(result, null, 2);

  if (options.display) {
    console.log(resultString);
  }

  if (options.output) {
    fs.writeFileSync(options.output, resultString, 'utf-8');
  }

} catch (error) {
  console.error("Помилка під час обробки JSON-файлу:", error.message);
  process.exit(1);
}