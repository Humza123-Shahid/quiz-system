const connectToMongo = require('./db');
const express = require('express')
var cors = require('cors')

connectToMongo();

const app = express()
const port = 5000

app.use(cors())
//Available Routes
// app.get('/', (req, res) => {
//   res.send('Hello World!')
// })
app.use(express.json())
app.use('/api/auth',require('./routes/auth'))
app.use('/api/questions',require('./routes/questions'))
app.use('/api/quizzes',require('./routes/quizzes'))
app.use('/api/results',require('./routes/results'))


app.listen(port, () => {
  console.log(`quizsystem backend listening at http://localhost:${port}`)
})