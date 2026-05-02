import { useEffect, useState } from "react";
import { log } from "./logger";

const TOKEN = "eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJzbTgxMDlAc3JtaXN0LmVkdS5pbiIsImV4cCI6MTc3NzcwMzk3NCwiaWF0IjoxNzc3NzAzMDc0LCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiNmU2MDhiZjYtN2FlYS00M2ZhLWFlZjYtODZlYTFiZDRlNWM4IiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoic2hhcm1pc3RoYSBiYWpoaSIsInN1YiI6ImQyYjExMzE5LWZmNzItNDVjYy1iYzNmLTIyNjQ2ZGU1YjQ2ZiJ9LCJlbWFpbCI6InNtODEwOUBzcm1pc3QuZWR1LmluIiwibmFtZSI6InNoYXJtaXN0aGEgYmFqaGkiLCJyb2xsTm8iOiJyYTIzMTEwMzIwMTAwMTgiLCJhY2Nlc3NDb2RlIjoiUWticHhIIiwiY2xpZW50SUQiOiJkMmIxMTMxOS1mZjcyLTQ1Y2MtYmMzZi0yMjY0NmRlNWI0NmYiLCJjbGllbnRTZWNyZXQiOiJmeUN4YmdCVHhCVU5VdGpHIn0";

function App() {
  const [notifications, setNotifications] = useState([]);
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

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
              Authorization: `Bearer ${TOKEN}`,
            },
          }
        );

        if (!res.ok) throw new Error();

        const data = await res.json();
        const list = data.notifications || data.data || [];

        const priorityMap = {
          Placement: 3,
          Result: 2,
          Event: 1,
        };

        const sorted = list
          .map((n) => ({
            ...n,
            score:
              (priorityMap[n.Type] || 0) +
              new Date(n.Timestamp).getTime() / 1000000000000,
          }))
          .sort((a, b) => b.score - a.score)
          .slice(0, 10);

        setNotifications(sorted);
        log("frontend", "info", "api", "Notifications fetched successfully");
      } catch {
        setError(true);

        const sampleData = [
          {
            ID: 1,
            Type: "Placement",
            Message: "Amazon hiring",
            Timestamp: new Date().toISOString(),
          },
          {
            ID: 2,
            Type: "Placement",
            Message: "Google hiring",
            Timestamp: new Date().toISOString(),
          },
          {
            ID: 3,
            Type: "Result",
            Message: "Mid sem results published",
            Timestamp: new Date().toISOString(),
          },
          {
            ID: 4,
            Type: "Event",
            Message: "Hackathon announced",
            Timestamp: new Date().toISOString(),
          },
        ];

        setNotifications(sampleData);
        log("frontend", "error", "api", "Failed to fetch notifications");
      } finally {
        setLoading(false);
      }
    };

    fetchNotifications();
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f5f7fa",
        display: "flex",
        justifyContent: "center",
        paddingTop: "30px",
      }}
    >
      <div style={{ width: "70%" }}>
        <h1>Notifications</h1>

        <div style={{ marginBottom: "20px" }}>
          {["All", "Placement", "Result", "Event"].map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              style={{
                marginRight: "10px",
                padding: "6px 12px",
                borderRadius: "6px",
                border: "1px solid #ccc",
                backgroundColor: filter === type ? "#007bff" : "#fff",
                color: filter === type ? "#fff" : "#000",
              }}
            >
              {type}
            </button>
          ))}
        </div>

        {error && (
          <p style={{ color: "red" }}>
            Unable to fetch live data. Showing sample notifications.
          </p>
        )}

        {loading ? (
          <p>Loading...</p>
        ) : (
          notifications
            .filter((n) => filter === "All" || n.Type === filter)
            .map((n) => (
              <div
                key={n.ID}
                style={{
                  padding: "15px",
                  marginBottom: "15px",
                  borderRadius: "10px",
                  boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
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
    </div>
  );
}

export default App;