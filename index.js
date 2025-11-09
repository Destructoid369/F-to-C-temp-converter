let tempF;
let tempC;

const convertToCelsius = (tempF) => {
  tempF = Number(tempF);
  tempC = (tempF - 32) / 1.8;
  return tempC;
};
const result = convertToCelsius(prompt(`Enter Fahrenheit temperature:`));
console.log(result);

const describeTemperature = () => {
  if (result === 0) {
    console.log(`Exactly freezing`);
  } else if (result < 0) {
    console.log(`Below freezing`);
  } else if (result < 20) {
    console.log(`Cold`);
  } else if (result < 30) {
    console.log(`Comfortable`);
  } else if (result < 40) {
    console.log(`Hot`);
  } else if (result >= 40) {
    console.log(`Melting!`);
  }
};
//const describeTemperature = (result) => {};

describeTemperature();
