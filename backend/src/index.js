const express = require('express')

// created an express instance
const app = express()

const port = 8080
 
app.get('/', (req, res) => {
  res.send('Hello World!')
});


app.get('/login', (req, res) => {
    res.send("Hello from the login endpoint!")
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
