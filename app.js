import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors("http://localhost:5173"));

app.get("/dni/:number", async (req, res) => {
  const url = `https://api.decolecta.com/v1/reniec/dni?numero=${req.params.number}`;
  console.log(url);
  const response = await fetch(url, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer sk_11669.S2EKZrN1WmdBmoZRWYU0Hc31kSqr0Uy1",
    },
  });
  const data = await response.json();
  console.log(data);
  res.json(data);
});

app.listen(3000);
