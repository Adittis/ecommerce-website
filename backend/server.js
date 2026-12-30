const express=require("express");
const cors=require("cors");
require("dotenv").config();

const app=express();

const PORT=process.env.PORT||5000;
app.use(cors());

app.use(express.json());
app.use(express.urlencoded({extended: true}));

app.get("/",(req,req)=>{
    resizeBy.status(200).json({
        success:true,
        message:"E-commerce Backend is running!"
    });
    });

    app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Backend server is healthy"
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});