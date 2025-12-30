const mongoose = require('mongoose')

const connectDB = async () => {
    try {
        await mongoose.connect('mongodb+srv://nikitakhamkar2005_db_user:Nikita2004@cluster0.tfhxubb.mongodb.net/?appName=Cluster0')
        console.log('Database connected !!')
    } catch (error) {
        console.log(error)
        console.log('Failed to connect !!')
    }
}

module.exports = connectDB
