import mongoose from 'mongoose';

//the function async await ensures one task is completed before the next one starts

const connectDB = async () =>{

//trycatch block is used to handle errors that may occur during the execution of the code inside the try block. If an error occurs, the catch block will execute and handle the error appropriately.   
try{ 
    const connectionInstance = await mongoose.connect
    //the MONGODB_URI is going to be extracted from the .env file and used to connect to the database. The process.env object is a global object in Node.js that provides access to environment variables. In this case, it is used to retrieve the value of the MONGODB_URI variable from the .env file.
    //this line ''connectionInstance.connection.host'' tell us the address  of the connection instance.We will see it in the terminal.
    (`${process.env.MONGODB_URI}`)
   console.log(`MongoDB connected
     ${connectionInstance.connection.host}`)
}catch(error){
 console.log("MONGODB connection failed", error)
 process.exit(1);
}
}
export default connectDB;

