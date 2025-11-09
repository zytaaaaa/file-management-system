const express = require('express')
const app = express()
const { MongoClient } = require('mongodb');
const path = require('path');

async function main() {
    const uri = "mongodb+srv://catherine:zyt1257125@cluster0.vvupz.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";
    const client = new MongoClient(uri);

    try {
        await client.connect();

        return client;
    } catch (e) {
        console.error(e);
    }
}

/*app.get('/api/data', async (req, res) => {
    try {
        const client = await main();
        const userData = await findOneListingByName(client, "Catherine");
        console.log('User data:', userData);
        res.json(userData);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

async function findOneListingByName(client, nameOfListing) {
    
    const result = await client.db("project").collection("user_info").findOne({ name: nameOfListing });
    if (result) {
        console.log(`Found a listing in the collection with the name '${nameOfListing}':`);
        console.log(result);
    } else {
        console.log(`No listings found with the name '${nameOfListing}'`);
    }
    return result;
}*/
app.get('/api/data', async (req, res) => {
    try {
        const client = await main();
        const userData = await findAllListings(client); // 获取所有用户数据
        console.log('User data:', userData);
        res.json(userData);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

async function findAllListings(client) {
    const results = await client.db("project").collection("user_info").find({}).toArray(); // 获取所有文档
    if (results.length > 0) {
        console.log(`Found ${results.length} listings in the collection:`);
        console.log(results);
    } else {
        console.log(`No listings found in the collection.`);
    }
    return results; // 返回所有文档的数组
}

// 设置静态文件目录
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'HomePage.html'));
});
app.get('/page3', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'page3.html'));
});
app.get('/page2', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'page2.html'));
});


app.use((req,res)=>{
         res.status(404).sendFile('error.html',{root:__dirname})
})
app.listen(3000)
main().catch(console.error);