import { Chemical } from "chemicaljs";

const turtle = new Chemical({
  port: Number(process.env.PORT) || 8000,
  staticDir: "dist",
});

await turtle.start();
console.log("🐢 Turtle is crawling the web");
