const express = require('express');
const fs = require('fs'); // Files save karne ke liye built-in File System tool
const app = express();
const PORT = 3000;

// Middleware: Server ko batana ke agar frontend se JSON data aaye to use samajh sake
app.use(express.json());

// Server ko batana ke hamara frontend (index.html) isi folder mein para hai
app.use(express.static(__dirname));

// 1. Website ka main page dikhane ka route
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

// 2. API Route: Frontend se order ka data receive karne aur save karne ke liye
app.post('/api/order', (req, res) => {
    const newOrder = req.body; // Frontend se bheja hua data yahan receive hua
    
    // Order ke sath date aur time bhi add kar dete hain
    newOrder.orderDate = new Date().toLocaleString();

    // Pehle se majood orders ko read karna (agar file pehle se bani hui hai)
    let ordersList = [];
    if (fs.existsSync('orders.json')) {
        const fileData = fs.readFileSync('orders.json', 'utf-8');
        ordersList = JSON.parse(fileData); // Text data ko wapas list/object bana diya
    }

    // Naye order ko list mein shamil (add) karna
    ordersList.push(newOrder);

    // Poori updated list ko wapas orders.json file mein permanently save kar dena
    fs.writeFileSync('orders.json', JSON.stringify(ordersList, null, 2));

    console.log("Naya order receive hua aur database me save ho gaya!", newOrder);

    // Frontend ko wapas success message bhejna
    res.json({ message: "Order placed and saved to database successfully!" });
});

// Server ko start karna
app.listen(PORT, () => {
    console.log(`Zabardast! Server chal raha hai: http://localhost:${PORT}`);
});