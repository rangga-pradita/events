import React, {useState} from "react";

function App(){
  const [userName, setUserName] = useState("");
  const handleSubmit = (event) => {
    event.preventDefault();
    alert(`Usernamenya, ${userName}!`);
  };

  const handleNameChange = (event) => {
    setUserName(event.target.value);
  };

  return(
    <form onSubmit={handleSubmit}>
      <label>
        Name: <input type="text" value={userName} onChange={handleNameChange} />
      </label>
      <button type="submit">SUBMIT</button>
    </form>
  );
}
export default App;