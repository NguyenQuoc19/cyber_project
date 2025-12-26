import "dotenv/config";

import app from "#src/app";

const port = process.env.PORT || 3000;
const server = app.listen(port, "0.0.0.0", () => { console.log(`App listening on port ${port}`); });

server.on("error", (err) => { console.error(`Server error`, undefined, err.stack); process.exit(1); });
process.on("SIGTERM", () => { server.close(() => { console.log("Server closed gracefully (SIGTERM)"); process.exit(0); }); });
process.on("SIGINT", () => { server.close(() => { console.log("Server closed gracefully (SIGINT)"); process.exit(0); }); });
