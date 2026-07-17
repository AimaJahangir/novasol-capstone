import { useEffect, useState } from "react";
import Header from "../components/Header";

function MainApp() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("https://api.github.com/users")
      .then((response) => response.json())
      .then((users) => setData(users));
  }, []);

  return (
    <div>
      <Header />

      <main>
        <h2>User List</h2>

        {data.map((user) => (
          <p key={user.id}>{user.login}</p>
        ))}
      </main>
    </div>
  );
}

export default MainApp;