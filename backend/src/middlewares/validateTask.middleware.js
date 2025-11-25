export const validateTask = (req, res, next) => {
    const { title } = req.body;
    if (!title) return res.status(400).json({ msg: "El título es obligatorio" });
    next();
};