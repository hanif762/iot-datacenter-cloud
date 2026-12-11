// Node-RED settings untuk deployment cloud.
// Semua rahasia dibaca dari environment variable (JANGAN ditulis di file ini / GitHub).
const fs = require('fs');
const path = require('path');

function need(name) {
  const v = process.env[name];
  if (!v) throw new Error('Environment variable ' + name + ' belum diisi');
  return v;
}

function hash(plain) {
  const paths = ['/usr/src/node-red', '/usr/src/node-red/node_modules/node-red', __dirname];
  const bcrypt = require(require.resolve('bcryptjs', { paths }));
  return bcrypt.hashSync(plain, 8);
}

// Kredensial broker MQTT dibuat dari env saat start (tidak disimpan di repo).
fs.writeFileSync(
  path.join(__dirname, 'flows_cred.json'),
  JSON.stringify({ broker1: { user: need('MQTT_USER'), password: need('MQTT_PASS') } })
);

module.exports = {
  flowFile: 'flows.json',
  credentialSecret: false,                 // flows_cred.json dibuat ulang dari env tiap start
  uiPort: process.env.PORT || 1880,        // host cloud menentukan PORT
  tlsConfigDisableLocalFiles: true,

  // Login editor Node-RED
  adminAuth: {
    type: 'credentials',
    users: [{
      username: process.env.ADMIN_USER || 'admin',
      password: hash(need('ADMIN_PASSWORD')),
      permissions: '*'
    }]
  },

  // Login (HTTP Basic) untuk halaman dashboard /ui
  httpNodeAuth: { user: need('DASH_USER'), pass: hash(need('DASH_PASSWORD')) },

  logging: { console: { level: 'info', metrics: false, audit: false } },
  editorTheme: { projects: { enabled: false } }
};
