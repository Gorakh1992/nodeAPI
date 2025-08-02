const express = require('express');
const dotenv = require('dotenv');
const helmet = require('helmet');
const cors = require('cors');
const rateLimiter = require('./src/middleware/rateLimiter');
const { sequelize } = require('./src/models');
const createDatabaseIfNotExists = require('./config/createAuthDB');
const userRoutes = require('./src/routes/user.routes')
const roleRoutes = require('./src/routes/role.routes')
const permissionRoutes = require('./src/routes/permission.routes');
const resourceRoutes = require('./src/routes/resource.routes');


dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(rateLimiter);


// Route bindings
app.use('/api/tenants/:tenantId/users', userRoutes);
app.use('/api/tenants/:tenantId/roles', roleRoutes);
app.use('/api/tenants/:tenantId', permissionRoutes); 
// app.use('/api/tenants/:tenantId/resources', resourceRoutes);

app.use((req, res, next) => {
  console.log('User- Service Request:', req.method, req.url);
  next();
});

// Start server only after DB check and sync
const startServer = async () => {
  await createDatabaseIfNotExists(); // check and create DB if not exist

  // Reinitialize sequelize with proper DB
  await sequelize.sync();
  console.log('Database synced');

  app.listen(PORT, () => {
    console.log(`User Service running on port ${PORT}`);
  });
};

startServer();
