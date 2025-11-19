exports.store = (req, res) => {
    const name = req.body.name || "Anonim";
    req.flash('form', `witaj ${name}!`);
    res.redirect('/');
};
