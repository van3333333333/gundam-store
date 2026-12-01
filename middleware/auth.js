function auth(req, res, next) {

    if (!req.session.user) {
        return res.status(401).json({
            message: "Vui lòng đăng nhập"
        });
    }

    next();
}

module.exports = auth;
function isAdmin(
    req,res,next
){

    if(

        !req.session.user ||

        req.session.user.role
        !== "admin"

    ){

        return res
        .status(403)
        .json({

            message:
            "Không có quyền"

        });

    }

    next();

}

module.exports = {
    isAdmin
};