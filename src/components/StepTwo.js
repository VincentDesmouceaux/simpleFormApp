const StepTwo = ({ name, email, onEdit }) => {
  return (
    <div className="result">
      <h1>Result</h1>

      <p>Name: {name}</p>
      <p>Email: {email}</p>

      <button type="button" onClick={onEdit}>
        Edit your information
      </button>
    </div>
  );
};

export default StepTwo;
