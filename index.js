const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

/*
()=>{

}
  */


app.get('/Home', (req, res) => {
  res.send('this is home url!')
})

app.get('/Home1', (req, res) => {
  res.send('this is home1 url!')
})


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
