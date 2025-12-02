export default Button;

function Button() {
  function greet() {
    alert("Hello from React!");
  }
  return (
    <div
      style={{
        border: "1px solid black",
        borderRadius: "10px",
        backgroundColor: "#f9f9f9",
        justifySelf: "center",
        alignItems: "center",
        textAlign: "center",
        margin: "100px",
        padding: "20px",
      }}
    >
      <h1>Welcome to React App</h1>
      <p>
        React want to say Hi to you, click the button to get a alert from react.
      </p>
      <button style={{ fontSize: "20px", padding: "10px" }} onClick={greet}>
        Click Me
      </button>
    </div>
  );
}
