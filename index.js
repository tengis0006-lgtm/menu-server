import express, { response } from "express";
import { MENU } from "./menulist.js";
const app = express();
const PORT = 4000;

app.get("/index", (request, response) => {
  response.json(MENU);
});
app.get("/menu", (request, response) => {
  const menu = MENU.filter((food) => {
    return food.type === menu;
  });
  response.json(menu);
});
app.get("/count", (request, response) => {
  const count = MENU.filter((food) => {
    return food.count;
  });
  response.json({ food: MENU.length });
});
app.get("/names", (request, response) => {
  const name = MENU.map((food) => {
    return food.name;
  });
  response.json(name);
});
app.get("/random", (request, response) => {
  const random = Math.floor(Math.random() * MENU);
  const randomId = MENU.find((food) => {
    return food.if === random;
  });
});
app.get("/drinks", (request, response) => {
  const drink = MENU.filter((food) => {
    return food.typeName === "Ундаа";
  });
  response.json(drink);
});
app.get("/cheap", (request, response) => {
  const cheap = MENU.filter((food) => {
    return food.price <= 5000;
  });
  response.json(cheap);
});
app.get("/popular", (request, response) => {
  const popular = MENU.filter((food) => {
    return food.popular === true;
  });
  response.json(popular);
});

app.listen(PORT, () => {
  console.log("http://localhost:4000");
});
