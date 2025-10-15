
class ErrorHandler extends Error{
   constructor(message,statusCode){
    super(message)
    this.statusCode=statusCode;
   } 
}

export const errorHandle=(error,req,res,next)=>{
    error.message=error.message|| "Internal Server Error";
    error.statusCode=error.statusCode|| 500;

    return res
 .status(500)
 .json({
     success: false,
     message: error.message
     });
}
export default ErrorHandler;