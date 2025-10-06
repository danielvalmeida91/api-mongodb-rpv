import cors from '@fastify/cors'
import { app } from './app.js'
import { connectMongo } from './mongodb.js'

async function server(){
    const port = process.env.PORT || 3333;
    app.register(cors, {
        origin: true,
        method: ["GET", "POST", "PUT", "PATCH", "DELETE"],
        allowedHeaders: ["Content-Type"]
    })

    app.listen({
        host: '0.0.0.0',
        port
    }).then(() => {
        console.log(`HTTP is running on PORT `+ port )
    })

}

server();
connectMongo();