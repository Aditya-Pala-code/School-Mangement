import "../css/Input.css";


function Input({ type = "text", placeholder, value, onChange }) {
  return (
    <div className="main_bx">
      <input
      className="input"
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
    />
    </div>
  );
}

export default Input;
