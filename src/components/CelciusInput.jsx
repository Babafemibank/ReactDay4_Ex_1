const CelciusInput = ({ value, setValue }) => {
  return (
    <div >
      <label >
        Celcius:
      </label>
      <input
        type="number"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        
      />
    </div>
  );
};

export default CelciusInput