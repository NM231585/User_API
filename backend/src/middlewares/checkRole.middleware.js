export const checkRole = (expectedRole) => {
    return (req, res, next) => {
        if (req.user.role !== expectedRole) {
            return res.status(403).json({ msg: "Acceso prohibido" });
            }
        next();
    };
};
