const path=require('path')
const fs=require('fs')
const mongoose=require('mongoose')

// Connects to MONGO_URL when it is set. Otherwise (local development only) starts a
// private MongoDB that stores its files in .data/ and fills it with demo data.
// Returns true when the local demo database is in use.
module.exports.connect = async () => {
    if(process.env.MONGO_URL){
        await mongoose.connect(process.env.MONGO_URL)
        return false
    }
    if(process.env.NODE_ENV==='production'){
        throw new Error('MONGO_URL must be set in production')
    }

    const {MongoMemoryServer}=require('mongodb-memory-server-core')
    const dbPath=path.join(__dirname,'.data','db')
    fs.mkdirSync(dbPath,{recursive: true})
    console.log('MONGO_URL not set, starting a local demo database (first run downloads MongoDB)...')
    const server=await MongoMemoryServer.create({
        instance: {dbPath, dbName: 'TutorMate', storageEngine: 'wiredTiger'}
    })

    const stop = async () => {
        await mongoose.disconnect()
        await server.stop({doCleanup: false})
        process.exit(0)
    }
    process.once('SIGINT',stop)
    process.once('SIGTERM',stop)

    await mongoose.connect(server.getUri('TutorMate'))
    const User=require('./models/user')
    if(await User.countDocuments()===0){
        await require('./seeds/seedDemo')()
        console.log('Added demo tutors, students and reviews.')
    }
    return true
}
