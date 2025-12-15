require('dotenv').config();
const sequelize = require('./config/db');

(async function(){
  try{
    await sequelize.authenticate();
    console.log('Connection OK');
    process.exit(0);
  }catch(err){
    console.error('Connection failed:', err.message || err);
    process.exit(1);
  }
})();
