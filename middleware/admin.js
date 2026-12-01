function admin(req, res, next) {

    if (
        !req.session.user ||
        req.session.user.role !== "admin"
    ) {
        return res.status(403).json({
            message: "Không có quyền truy cập"
        });
    }

    next();
}

module.exports = admin;