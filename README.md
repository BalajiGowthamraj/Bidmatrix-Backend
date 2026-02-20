backend/
│
├── src/
│   │
│   ├── config/
│   │   ├── db.js
│   │   ├── cloudinary.js
│   │   └── email.js
│   │
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   ├── product.controller.js
│   │   ├── auction.controller.js
│   │   └── bid.controller.js
│   │
│   ├── models/
│   │   ├── user.model.js
│   │   ├── product.model.js
│   │   ├── auction.model.js
│   │   └── bid.model.js
│   │
│   ├── routes/
│   │   ├── auth.routes.js
│   │   ├── product.routes.js
│   │   ├── auction.routes.js
│   │   └── bid.routes.js
│   │
│   ├── middlewares/
│   │   ├── auth.middleware.js
│   │   ├── role.middleware.js
│   │   ├── validate.middleware.js
│   │   └── error.middleware.js
│   │
│   ├── schemas/
│   │   ├── auth.schema.js
│   │   ├── product.schema.js
│   │   ├── auction.schema.js
│   │   └── bid.schema.js
│   │
│   ├── services/
│   │   ├── email.service.js
│   │   ├── auction.service.js
│   │   └── bid.service.js
│   │
│   ├── utils/
│   │   ├── generateToken.js
│   │   └── uploadToCloudinary.js
│   │
│   ├── app.js
│   └── server.js
│
├── .env
├── package.json
└── README.md