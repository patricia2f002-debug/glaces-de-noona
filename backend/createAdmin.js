const mongoose = require('mongoose');
const User = require('./models/User');

mongoose.connect('mongodb://localhost:27017/glaces-de-noona')
  .then(async () => {
    console.log('✅ Connecté à MongoDB');
    
    // Vérifier si admin existe déjà
    let admin = await User.findOne({ username: 'admin' });
    
    if (!admin) {
      // Créer l'admin s'il n'existe pas
      admin = await User.create({
        username: 'admin',
        email: 'admin@noona.com',
        password: 'admin123',
        role: 'admin',
        phone: '',
        address: {}
      });
      console.log('✅ Admin créé avec succès !');
    } else {
      // Mettre à jour le rôle si l'admin existe déjà
      await User.updateOne(
        { username: 'admin' },
        { $set: { role: 'admin' } }
      );
      console.log('✅ Admin mis à jour !');
    }
    
    // Vérifier si noona existe
    let noona = await User.findOne({ username: 'noona' });
    
    if (!noona) {
      // Créer noona en admin aussi
      noona = await User.create({
        username: 'noona',
        email: 'noona@glaces.com',
        password: '123456',
        role: 'admin',
        phone: '',
        address: {}
      });
      console.log('✅ Noona créé avec succès (ADMIN) !');
    } else {
      // Mettre noona en admin
      await User.updateOne(
        { username: 'noona' },
        { $set: { role: 'admin' } }
      );
      console.log('✅ Noona mis à jour en ADMIN !');
    }
    
    // Afficher tous les utilisateurs
    const users = await User.find({}, 'username email role');
    console.log('\n📋 Utilisateurs dans la base :');
    users.forEach(u => {
      console.log(`  - ${u.username} (${u.email}) - Rôle: ${u.role}`);
    });
    
    process.exit(0);
  })
  .catch(err => {
    console.error('❌ Erreur:', err);
    process.exit(1);
  });
