import { createServer } from "node:http";
import { port } from "./index.js";
import { handleRoutes } from "./router.js";

const serverPort = Number(port ?? 3000);

export const data = [
    { id: 1, name: "Israel Israeli", age: 22, major: "Computer Science" },
    { id: 2, name: "Sarah Levi", age: 24, major: "Mathematics" },
    { id: 3, name: "Yossi Cohen", age: 21, major: "Physics" },
    { id: 4, name: "Noa Avraham", age: 23, major: "Biology" },
    { id: 5, name: "David Mizrahi", age: 25, major: "Chemistry" },
];

const server = createServer(async (req, res) => {
    console.log(req.url);

    const isHandled = await handleRoutes(req, res);
    if (!isHandled) {
        res.writeHead(404, { "Content-Type": "application/json" });
        res.end(JSON.stringify({
            error: "Route not found",
            statusCode: 404,
            path: req.url ?? "",
        }));
    }
});

server.listen(serverPort, () => {
    console.log(`[server] http://localhost:${serverPort}`);
});
