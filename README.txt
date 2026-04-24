clothing-swap-backend/
├── src/
│   ├── config/
│   │   ├── db.js             # MongoDB/PostgreSQL connection
│   │   └── cloudStorage.js   # cloud image upload config
│   ├── models/               # Mongoose/Sequelize schemas
│   │   ├── User.js
│   │   ├── Listing.js
│   │   ├── SwapRequest.js
│   │   └── Message.js
│   ├── controllers/          # request handler logic
│   │   ├── authController.js
│   │   ├── userController.js
│   │   ├── listingController.js
│   │   ├── swapController.js
│   │   ├── chatController.js
│   │   └── adminController.js
│   ├── routes/               # Express router definitions
│   │   ├── authRoutes.js
│   │   ├── userRoutes.js
│   │   ├── listingRoutes.js
│   │   ├── swapRoutes.js
│   │   ├── chatRoutes.js
│   │   └── adminRoutes.js
│   ├── middleware/
│   │   ├── authMiddleware.js  # JWT verify
│   │   ├── adminMiddleware.js # role check
│   │   ├── uploadMiddleware.js# multer image handling
│   │   └── errorHandler.js
│   ├── utils/
│   │   ├── generateToken.js
│   │   └── swapValueCalc.js  # value estimation logic
│   └── socket/
│       └── chatSocket.js     # Socket.io real-time chat
├── server.js                 # Express app entry point
├── .env
└── package.json