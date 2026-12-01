function isLoggedIn(
    req,
    res,
    next
){

    if(
        !req.session.user
    ){

        return res
        .status(401)
        .json({
            message:
            "Vui lòng đăng nhập"
        });

    }

    next();

}

function isAdmin(
    req,
    res,
    next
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

function isStaff(
    req,
    res,
    next
){

    if(

        !req.session.user ||

        (

            req.session.user.role
            !== "staff"

            &&

            req.session.user.role
            !== "admin"

        )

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

    isLoggedIn,
    isAdmin,
    isStaff

};