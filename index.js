const express = require("express");
const app = express();

// middleware (JSON data accept गर्न)
app.use(express.json());

// Home route
app.get("/", (req, res) => {
	res.send("🚀 Simple Express API Running");
});

// GET API
app.get("/api/users", (req, res) => {
	res.json([
		{ id: 1, name: "Ram" },
		{ id: 2, name: "Shyam" },
	]);
});

// POST API
app.post("/api/users", (req, res) => {
	const user = req.body;
	res.status(201).json({
		message: "User added successfully",
		user,
	});
});

// Server start
const PORT = 3000;
app.listen(PORT, () => {
	console.log(`Server running on http://localhost:${PORT}`);
});
