import express from 'express'
import os from 'os'

const app = express()
const PORT = 3000

// Root route
app.get("/", (req, res) => {
  const helloMessage = `<h1>Hello from the ${os.hostname()}</h1>`
  console.log(helloMessage)
  res.send(helloMessage)
})

// Nginx route (service içində DNS "nginx" olacaq)
app.get("/nginx", async (req, res) => {
  try {
    const url = "http://nginx:80"   // portu açıq yazmaq daha dəqiqdir
    const response = await fetch(url)
    const body = await response.text()
    res.send(body)
  } catch (err) {
    res.status(500).send("Error connecting to nginx")
  }
})

// JSONPlaceholder route (xarici API)
app.get("/jsonplaceholder", async (req, res) => {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts/1")
    const data = await response.json()
    res.json(data)
  } catch (err) {
    res.status(500).send("Error fetching from jsonplaceholder")
  }
})

// Only one listen
app.listen(PORT, () => {
  console.log(`Web server is listening at port ${PORT}`)
})
