import http from "http";
import * as fs from "fs/promises";
import { json, text } from "stream/consumers";

const server = http.createServer();
server.on("request", async (req, res) => {
  const persedUrl = new URL(req.url, `http://${req.headers.host}`);
  const pathname = persedUrl.pathname;
  if (req.method == "GET" && pathname == "/get-users") {
    try {
      const data =
        (await fs.readFile("database.json", { encoding: "utf-8" })) ||
        JSON.stringify([]);
      res.writeHead(200, { "content-type": "application/json" });
      res.end(data);
      return;
    } catch (error) {
      console.log(error.message);
      res.writeHead(400, { "content-type": "application/json" });
      res.end("Failed to access users");
      return;
    }
  }
  if (req.method === "GET" && pathname === "/get-uesr") {
    const id = persedUrl.searchParams.get("id");
    if (!id) {
      res.writeHead(400, { "content-type": "application/json" });
      res.end("Missing Parameter Id");
      return;
    }
    try {
      const data =
        (await fs.readFile("database.json", { encoding: "utf-8" })) ||
        JSON.stringify([]);
      const users = JSON.parse(data);
      const user = users.filter((u) => u.id == id);
      if (user.length != 1) {
        throw new Error();
      }
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify(user[0]));
      return;
    } catch (error) {
      console.log(error.message);
      res.writeHead(400, { "content-type": "application/json" });
      res.end("Failed to access users");
      return;
    }
  }
  if (req.method === "POST" && pathname === "/add-user") {
    try {
      const rawBody = await text(req);
      const body = rawBody ? JSON.parse(rawBody) : {};

      const user = {
        id: crypto.randomUUID(),
        name: body.name || "",
        email: body.email || "",
        role: body.role || "user",
        updateTime: new Date(),
        createTime: new Date(),
      };

      const users =
        JSON.parse(await fs.readFile("database.json", { encoding: "utf-8" })) ||
        [];
      const updated_user = [...users, user];

      await fs.writeFile("database.json", JSON.stringify(updated_user), {
        encoding: "utf8",
      });
      res.writeHead(201, { "Content-Type": "application/json" });
      res.end(
        JSON.stringify({ message: "User Created succesfully", user: user }),
      );
    } catch (error) {
      res.writeHead(400, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "Invalid JSON body" }));
    }
    return;
  }
  if (req.method === "POST" && pathname === "/delete-user") {
    const id = persedUrl.searchParams.get("id");
    if (!id) {
      res.writeHead(400, { "content-type": "application/json" });
      res.end("Missing Parameter Id");
      return;
    }
    try {
      const data =
        (await fs.readFile("database.json", { encoding: "utf-8" })) ||
        JSON.stringify([]);
      const users = JSON.parse(data);
      const user = users.filter((u) => u.id == id);
      if (user.length != 1) {
        throw new Error();
      }
      const updated_user=users.filter((u) => u.id != id);
        await fs.writeFile("database.json", JSON.stringify(updated_user), {
        encoding: "utf8",
      });
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify({
        messeage:"User Deleted Successfully"
      }));
      return;
    } catch (error) {
      console.log(error.message);
      res.writeHead(400, { "content-type": "application/json" });
      res.end("Failed to access users");
      return;
    }
  }
  res.writeHead(200, { "content-type": "application/json" });
  res.end("Route Not Found");
});
server.listen(5000);
