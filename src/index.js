import dotenv from 'dotenv';
import connectDB from './config/database.js';
import app from './config/app.js';

dotenv.config({
    path: './.env',
});

const StartServer = async () => {
    try{
         await connectDB();
         app.on('error', (error) => {
            throw error;
         });
//To know that this particular port is comming from .env and thus will be written in terminal
         app.listen(process.env.PORT || 8000 , () => {
          console.log(`Server is running on PORT: ${process.env.PORT}`)
         })
         //To catch our errors
    }catch(error){
        console.log('MongoDB connection failed', error)
        
    }
}

StartServer();