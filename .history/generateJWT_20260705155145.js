const jwt = require('jsonwebtoken');

module.exports = async (payload) => {
    const token = jwt.sign(payload,process.env.,{expiresIn: '1h'} );

    return token;
};