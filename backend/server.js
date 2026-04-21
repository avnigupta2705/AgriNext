import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import connectDB from './config/mongodb.js'
import connectCloudinary from './config/cloudinary.js'
import userRouter from './routes/userRoute.js'
import productRouter from './routes/productRoute.js'
import cartRouter from './routes/cartRoute.js'
import orderRouter from './routes/orderRoute.js'
import voiceRouter from "./routes/voiceRoute.js";
import geminiChatbotRouter from './routes/geminiChatbotRouter.js'
import { setupSwagger } from './swagger.js'

// App Config
const app = express()
const port = process.env.PORT || 4000
connectDB()
connectCloudinary()



// middlewares
app.use(express.json())
app.use(cors({ origin: "*" })); 

// Swagger API documentation
setupSwagger(app)


// api endpoints
app.use('/api/user',userRouter)
app.use('/api/product',productRouter)
app.use('/api/cart',cartRouter)
app.use('/api/order',orderRouter)
app.use("/api/voice", voiceRouter);
app.use('/api/chatbot', geminiChatbotRouter)

app.get('/',(req,res)=>{
    res.send("API Working")
})

app.listen(port, ()=> console.log('Server started on PORT : '+ port))