const express = require('express');
const app = express();
const cors = require("cors");
const userRouter = require("./routes/userRouter");
const homeRouter = require('./routes/homeRoutes');

app.use(cors())
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(userRouter);
app.use(homeRouter)



app.use("/", (req,res)=>{
    res.send("server is running");
})





app.listen(3000, ()=>{
    console.log('Server is running on port http://localhost:3000');
});

