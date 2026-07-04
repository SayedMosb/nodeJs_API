class appError extends Error{
    constructor(){
        super();
    }
    create(message,statusCode,statusText){
        this.message =message;
        this.statusCode =statusCode;
        this.statusText =statusText;

    }
}
module.exports = new appError();
