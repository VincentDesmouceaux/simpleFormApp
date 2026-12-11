import "./App.css";
import { useState } from "react";
import Footer from "./components/Footer";
import StepTwo from "./components/StepTwo";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [showResult, setShowResult] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();

    setErrorMessage("");

    if (!name.trim() || !email.trim() || !password) {
      setErrorMessage("Tous les champs sont obligatoires");
      return;
    }

    if (password !== confirmPassword) {
      setErrorMessage("Les mots de passe sont différents");
      return;
    }

    setPassword("");
    setConfirmPassword("");
    setShowResult(true);
  };

  const handleEdit = () => {
    setErrorMessage("");
    setShowResult(false);
  };

  return (
    <div className="App">
      {!showResult ? (
        <>
          <h1>Create account</h1>

          <form onSubmit={handleSubmit}>
            <p>Name</p>
            <input
              placeholder="Name"
              aria-label="Name"
              type="text"
              name="name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />

            <p>Email</p>
            <input
              placeholder="Email"
              aria-label="Email"
              type="email"
              name="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />

            <p>Password</p>
            <input
              placeholder="Password"
              aria-label="Password"
              type="password"
              name="password"
              autoComplete="new-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />

            <p>Confirm your Password</p>
            <input
              placeholder="Confirm your Password"
              aria-label="Confirm your Password"
              type="password"
              name="confirmPassword"
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(event) =>
                setConfirmPassword(event.target.value)
              }
              required
            />

            <div>
              <input
                className="button"
                type="submit"
                value="Register"
              />
            </div>

            {errorMessage && (
              <p className="erreur" role="alert">
                {errorMessage}
              </p>
            )}
          </form>
        </>
      ) : (
        <StepTwo
          name={name}
          email={email}
          onEdit={handleEdit}
        />
      )}

      <Footer />
    </div>
  );
}

export default App;
