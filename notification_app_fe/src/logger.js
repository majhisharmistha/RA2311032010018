const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJzbTgxMDlAc3JtaXN0LmVkdS5pbiIsImV4cCI6MTc3NzcwMzk3NCwiaWF0IjoxNzc3NzAzMDc0LCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiNmU2MDhiZjYtN2FlYS00M2ZhLWFlZjYtODZlYTFiZDRlNWM4IiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoic2hhcm1pc3RoYSBiYWpoaSIsInN1YiI6ImQyYjExMzE5LWZmNzItNDVjYy1iYzNmLTIyNjQ2ZGU1YjQ2ZiJ9LCJlbWFpbCI6InNtODEwOUBzcm1pc3QuZWR1LmluIiwibmFtZSI6InNoYXJtaXN0aGEgYmFqaGkiLCJyb2xsTm8iOiJyYTIzMTEwMzIwMTAwMTgiLCJhY2Nlc3NDb2RlIjoiUWticHhIIiwiY2xpZW50SUQiOiJkMmIxMTMxOS1mZjcyLTQ1Y2MtYmMzZi0yMjY0NmRlNWI0NmYiLCJjbGllbnRTZWNyZXQiOiJmeUN4YmdCVHhCVU5VdGpHIn0.oWrX7kN7lH-NEbmJnwpo61l-GZ8OGuQL8MdOOggujV8";

export const log = async (stack, level, pkg, message) => {
  try {
    const res = await fetch("http://20.207.122.201/evaluation-service/logs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${TOKEN}`   // ⭐ THIS WAS MISSING
      },
      body: JSON.stringify({
        stack,
        level,
        package: pkg,
        message
      })
    });

    const data = await res.json();
    console.log("LOG:", data);
  } catch (err) {
    console.error("Logging failed:", err);
  }
};