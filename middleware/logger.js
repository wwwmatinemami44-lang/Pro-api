const logger = (req, res, next) => {
    console.log(
        `${new.Date().toISOString()} - ${req.method} ${req.originalUrl}`
    );

    next();
};

// =>
module.exports = logger; 



// اون متد های باقیمونده را بنویسم و بعد تستش کنم