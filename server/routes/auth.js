const express = require('express');
const bcrypt = require('bcrypt');
const path = require('path');
const router = express.Router();

// Configuration from env
const ADMIN_USER = process.env.ADMIN_USER || 'admin';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || null; // plain password (for demo only)
const ADMIN_PASSWORD_HASH = process.env.ADMIN_PASSWORD_HASH || null; // recommended

let passwordHash = ADMIN_PASSWORD_HASH;

(async function prepareHash(){
  if(!passwordHash){
    if(ADMIN_PASSWORD){
      console.warn('WARNING: ADMIN_PASSWORD is set in env. This is okay for local/dev but not recommended for production.');
      passwordHash = await bcrypt.hash(ADMIN_PASSWORD, 10);
      console.log('Admin password hashed in-memory for this run.');
    }else{
      console.warn('No admin credentials configured. Login will always fail until ADMIN_USER/ADMIN_PASSWORD or ADMIN_PASSWORD_HASH is set.');
    }
  }
})();

function ensureLoggedIn(req, res, next){
  if(req.session && req.session.isAdmin){
    return next();
  }
  return res.redirect('/login');
}

router.get('/login', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'server', 'views', 'login.html'));
});

router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  if(!username || !password){
    return res.status(400).send('Missing username or password');
  }
  if(username !== ADMIN_USER){
    return res.status(401).send('Invalid credentials');
  }
  if(!passwordHash){
    return res.status(500).send('Admin credentials not configured on server');
  }
  const ok = await bcrypt.compare(password, passwordHash);
  if(ok){
    req.session.isAdmin = true;
    req.session.username = ADMIN_USER;
    return res.redirect('/admin');
  }
  return res.status(401).send('Invalid credentials');
});

router.get('/admin', ensureLoggedIn, (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'server', 'views', 'admin.html'));
});

router.get('/logout', (req, res) => {
  req.session.destroy(()=>{
    res.redirect('/');
  });
});

module.exports = router;
