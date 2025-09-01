const express = require("express");  // import
const app = express(); // assign in app variable
const port = 2000; // create port

app.use(express.json());  // midware

// app.get("/",(req,res) =>{  // ApiData
//     const data = "Bhupendra Singh"
//     res.json(data); // convert data in json
// });

// app.get("/one",(req,res)=>{
//     const data = "Aadi Singh"
//     res.json(data);
// });

// app.get("/two",(req,res)=>{
//     const data = "Aadi Singh Rajput"
//     res.json(data);
// })

// app.get("/three",(req,res)=>{
//          const data =[{
//         id:1,
//         name:"Aadi",
//         city:"Mtr",
//         num:991700
//     },
//     {
//         id:2,
//         name:"Aadi Singh",
//         city:"Agr",
//         num:99170067
//     },
//     {
//         id:3,
//         name:"Aadi Rajput",
//         city:"Mtr-Agr",
//         num:99170000
//     },
//     {
//         id:4,
//         name:"Aadi",
//         city:"Agr-Mtr",
//         num:991711111
//     }
// ]
// res.json(data);
// })

//Routes
const userRoute = require("./Routes/api");
app.use("/",userRoute);

app.listen(port,() =>{   // listen function
    console.log(`http://localhost:${port}`);
});