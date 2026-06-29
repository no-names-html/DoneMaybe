import { useState } from "react";

const LeftMenu = () => {
  const [value, setValue] = useState("");
  const [isShow, showSearchText] = useState(false);

  function toShowText() {
    showSearchText(true);
  }

  return (
    <div
      style={{ border: "1px solid olive", height: "100vh" }}
      className="left-menu"
    >
      <input
        type="text"
        placeholder="Search..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <button onClick={toShowText}>Search</button>
      {isShow && <p>{value}</p>}
    </div>
  );
};

export default LeftMenu;
