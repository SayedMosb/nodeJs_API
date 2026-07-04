
module.exports =async(payload)=>{
    const token = await JsonWebTokenError.sign(
        payload,
        process.env.JWT_SECRET_KEY,
        {expiresIn:'Im'}
    );
    return token;
}