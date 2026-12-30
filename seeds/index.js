// npm run seed: adds the demo data to the database in MONGO_URL.
// Not needed for the local demo database, which is filled on first start.
require('dotenv').config()
const mongoose=require('mongoose')
const seedDemo=require('./seedDemo')

async function main() {
    if(process.env.NODE_ENV==='production'){
        throw new Error('Refusing to add demo accounts with a public password in production')
    }
    if(!process.env.MONGO_URL){
        throw new Error('MONGO_URL is not set. Just run "npm start": it creates a local demo database.')
    }
    await mongoose.connect(process.env.MONGO_URL)
    await seedDemo()
    console.log('Demo data added.')
}

main()
    .catch(err => {
        console.error(err.message)
        process.exitCode=1
    })
    .finally(() => mongoose.disconnect())
