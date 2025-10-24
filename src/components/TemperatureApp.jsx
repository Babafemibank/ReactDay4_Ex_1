import { useState } from "react";
import CelciusInput from "./CelciusInput";
import FahrenheitInput from "./FahrenheitInput";
const TemperatureApp = () => {
  const [celsius, setCelsius] = useState(0);
  const [fahrenheit, setFahrenheit] = useState(32);

  const handleCelsiusChange = (value) => {
    setCelsius(value);

    const c = Number(value);

    const f = (c * 9) / 5 + 32;
    setFahrenheit(f.toFixed(2));
  };

  const handleFahrenheitChange = (value) => {
    setFahrenheit(value);

    const f = Number(value);

    const c = ((f - 32) * 5) / 9;
    setCelsius(c.toFixed(2));
  };

  return (
    <div>
      <div>
        <h1>Temperature Converter</h1>
<p>Enter a temperature </p>
        <CelciusInput value={celsius} setValue={handleCelsiusChange} />

        <FahrenheitInput value={fahrenheit} setValue={handleFahrenheitChange} />

        <div>
          
        </div>
      </div>
    </div>
  );
};

export default TemperatureApp;
