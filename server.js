import express from 'express'

const app = express()
const PORT = 3333

app.use(express.json())

app.get('/', (request, response) => {
  response.json({
    message: 'Carlos Acutis: O padroeiro da internet'
  })
})

app.listen(PORT, () => {
  console.log(`Server running on port http://localhost:${PORT}`)
})