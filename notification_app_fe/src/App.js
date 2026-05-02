import { useEffect, useState } from "react";
import { log } from "./logger";

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJzbTgxMDlAc3JtaXN0LmVkdS5pbiIsImV4cCI6MTc3NzcwMzk3NCwiaWF0IjoxNzc3NzAzMDc0LCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiNmU2MDhiZjYtN2FlYS00M2ZhLWFlZjYtODZlYTFiZDRlNWM4IiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoic2hhcm1pc3RoYSBiYWpoaSIsInN1YiI6ImQyYjExMzE5LWZmNzItNDVjYy1iYzNmLTIyNjQ2ZGU1YjQ2ZiJ9LCJlbWFpbCI6InNtODEwOUBzcm1pc3QuZWR1LmluIiwibmFtZSI6InNoYXJtaXN0aGEgYmFqaGkiLCJyb2xsTm8iOiJyYTIzMTEwMzIwMTAwMTgiLCJhY2Nlc3NDb2RlIjoiUWticHhIIiwiY2xpZW50SUQiOiJkMmIxMTMxOS1mZjcyLTQ1Y2MtYmMzZi0yMjY0NmRlNWI0NmYiLCJjbGllbnRTZWNyZXQiOiJmeUN4YmdCVHhCVU5VdGpHIn0.oWrX7kN7lH-NEbmJnwpo61l-GZ8OGuQL8MdOOggujV8";

function App() {
  const [notifications, setNotifications] = useState([]);
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        log("frontend", "info", "api", "Fetching notifications");

        const res = await fetch(
          "http://20.207.122.201/evaluation-service/notifications",
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              "Authorization": `Bearer ${TOKEN}`
            }
          }
        );

        const data = await res.json();
        console.log(data);

        const priorityMap = {
          Placement: 3,
          Result: 2,
          Event: 1,
        };

        const sorted = data.notifications
          .map((n) => ({
            ...n,
            score:
              (priorityMap[n.Type] || 0) +
              new Date(n.Timestamp).getTime() / 1000000000000,
          }))
          .sort((a, b) => b.score - a.score)
          .slice(0, 10);

        setNotifications(sorted);
        setLoading(false);

        log(
          "frontend",
          "info",
          "api",
          "Notifications fetched successfully"
        );
      } catch (err) {
        log("frontend", "error", "api", "Failed to fetch notifications");
        setLoading(false);
      }
    };

    fetchNotifications();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Notifications</h1>

      <div style={{ marginBottom: "15px" }}>
        <button onClick={() => setFilter("All")}>All</button>{" "}
        <button onClick={() => setFilter("Placement")}>Placement</button>{" "}
        <button onClick={() => setFilter("Result")}>Result</button>{" "}
        <button onClick={() => setFilter("Event")}>Event</button>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : (
        notifications
          .filter((n) => filter === "All" || n.Type === filter)
          .map((n) => (
            <div
              key={n.ID}
              style={{
                border: "1px solid #ccc",
                padding: "10px",
                margin: "10px 0",
                borderRadius: "8px",
                backgroundColor:
                  n.Type === "Placement"
                    ? "#d4edda"
                    : n.Type === "Result"
                    ? "#fff3cd"
                    : "#f8d7da",
              }}
            >
              <strong>{n.Type}</strong>
              <p>{n.Message}</p>
              <small>
                {new Date(n.Timestamp).toLocaleString()}
              </small>
            </div>
          ))
      )}
    </div>
  );
}

export default App;