const FahrenheitInput = ({ value, setValue }) => {
  return (
    <div>
      <label>
        Fahrenheit:
      </label>
      <input
        type="number"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
    </div>
  );
};
export default FahrenheitInput
