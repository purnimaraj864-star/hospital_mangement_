const errorHandler=(err,req,res,next)=>{
    console.log(err);
    res.status(err.status||500).json({
        sucess:false,
        message: err.message || "Internal Server Error"

    })
    
};

module.exports=errorHandler;