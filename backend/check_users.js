const { User } = require('./models');

async function checkUsers() {
    try {
        const users = await User.findAll();
        console.log('Current Users:', JSON.stringify(users, null, 2));
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

checkUsers();
