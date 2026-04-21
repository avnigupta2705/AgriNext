import swaggerUi from 'swagger-ui-express';

// Central OpenAPI specification for all APIs
const swaggerSpec = {
  openapi: '3.0.0',
  info: {
    title: 'AgriNext API Documentation',
    version: '1.0.0',
    description: 'REST API documentation for the AgriNext backend.',
  },
  servers: [
    {
      url: process.env.SWAGGER_SERVER_URL || 'http://localhost:4000',
      description: 'Local server',
    },
  ],
  tags: [
    { name: 'Users', description: 'User authentication and management' },
    { name: 'Products', description: 'Product catalog and stock management' },
    { name: 'Cart', description: 'Shopping cart operations' },
    { name: 'Orders', description: 'Order placement and administration' },
    { name: 'Voice', description: 'Voice assistant commands' },
    { name: 'Chatbot', description: 'Gemini chatbot endpoints' },
  ],
  paths: {
    // User routes
    '/api/user/register': {
      post: {
        tags: ['Users'],
        summary: 'Register a new user',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  name: { type: 'string' },
                  email: { type: 'string', format: 'email' },
                  password: { type: 'string', format: 'password' },
                },
                required: ['name', 'email', 'password'],
              },
            },
          },
        },
        responses: {
          201: { description: 'User registered successfully' },
          400: { description: 'Validation or registration error' },
        },
      },
    },
    '/api/user/login': {
      post: {
        tags: ['Users'],
        summary: 'Login a user',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  email: { type: 'string', format: 'email' },
                  password: { type: 'string', format: 'password' },
                },
                required: ['email', 'password'],
              },
            },
          },
        },
        responses: {
          200: { description: 'Login successful' },
          401: { description: 'Invalid credentials' },
        },
      },
    },
    '/api/user/admin': {
      post: {
        tags: ['Users'],
        summary: 'Admin login',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  email: { type: 'string', format: 'email' },
                  password: { type: 'string', format: 'password' },
                },
                required: ['email', 'password'],
              },
            },
          },
        },
        responses: {
          200: { description: 'Admin login successful' },
          401: { description: 'Invalid credentials' },
        },
      },
    },
    '/api/user/google-login': {
      post: {
        tags: ['Users'],
        summary: 'Login/register using Google OAuth token',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  token: { type: 'string', description: 'Google ID token' },
                },
                required: ['token'],
              },
            },
          },
        },
        responses: {
          200: { description: 'Google login successful' },
          400: { description: 'Invalid token or login error' },
        },
      },
    },

    // Product routes
    '/api/product/add': {
      post: {
        tags: ['Products'],
        summary: 'Add a new product (admin only)',
        requestBody: {
          required: true,
          content: {
            'multipart/form-data': {
              schema: {
                type: 'object',
                properties: {
                  name: { type: 'string' },
                  price: { type: 'number' },
                  category: { type: 'string' },
                  stock: { type: 'integer' },
                  image1: { type: 'string', format: 'binary' },
                  image2: { type: 'string', format: 'binary' },
                  image3: { type: 'string', format: 'binary' },
                  image4: { type: 'string', format: 'binary' },
                },
              },
            },
          },
        },
        responses: {
          201: { description: 'Product created successfully' },
          400: { description: 'Validation error' },
          401: { description: 'Unauthorized' },
        },
      },
    },
    '/api/product/remove': {
      post: {
        tags: ['Products'],
        summary: 'Remove a product (admin only)',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  id: { type: 'string' },
                },
                required: ['id'],
              },
            },
          },
        },
        responses: {
          200: { description: 'Product removed successfully' },
          404: { description: 'Product not found' },
        },
      },
    },
    '/api/product/single': {
      post: {
        tags: ['Products'],
        summary: 'Get a single product by ID',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  id: { type: 'string' },
                },
                required: ['id'],
              },
            },
          },
        },
        responses: {
          200: { description: 'Product data returned' },
          404: { description: 'Product not found' },
        },
      },
    },
    '/api/product/list': {
      get: {
        tags: ['Products'],
        summary: 'Get list of all products',
        responses: {
          200: { description: 'List of products returned' },
        },
      },
    },
    '/api/product/purchase': {
      post: {
        tags: ['Products'],
        summary: 'Purchase a product and update stock (admin only)',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  productId: { type: 'string' },
                  quantity: { type: 'integer' },
                },
                required: ['productId', 'quantity'],
              },
            },
          },
        },
        responses: {
          200: { description: 'Purchase successful and stock updated' },
          400: { description: 'Insufficient stock or invalid product' },
        },
      },
    },
    '/api/product/update-stock': {
      post: {
        tags: ['Products'],
        summary: 'Update product stock (admin only)',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  id: { type: 'string' },
                  stock: { type: 'integer' },
                },
                required: ['id', 'stock'],
              },
            },
          },
        },
        responses: {
          200: { description: 'Stock updated successfully' },
          404: { description: 'Product not found' },
        },
      },
    },

    // Cart routes
    '/api/cart/get': {
      post: {
        tags: ['Cart'],
        summary: 'Get current user cart',
        responses: {
          200: { description: 'Cart returned' },
          401: { description: 'Unauthorized' },
        },
      },
    },
    '/api/cart/add': {
      post: {
        tags: ['Cart'],
        summary: 'Add an item to cart',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  itemId: { type: 'string' },
                  quantity: { type: 'integer' },
                },
              },
            },
          },
        },
        responses: {
          200: { description: 'Item added/updated in cart' },
          401: { description: 'Unauthorized' },
        },
      },
    },
    '/api/cart/update': {
      post: {
        tags: ['Cart'],
        summary: 'Update cart items',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
              },
            },
          },
        },
        responses: {
          200: { description: 'Cart updated' },
          401: { description: 'Unauthorized' },
        },
      },
    },

    // Order routes
    '/api/order/list': {
      post: {
        tags: ['Orders'],
        summary: 'Get all orders (admin only)',
        responses: {
          200: { description: 'Orders list returned' },
          401: { description: 'Unauthorized' },
        },
      },
    },
    '/api/order/status': {
      post: {
        tags: ['Orders'],
        summary: 'Update order status (admin only)',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  orderId: { type: 'string' },
                  status: { type: 'string' },
                },
              },
            },
          },
        },
        responses: {
          200: { description: 'Order status updated' },
          401: { description: 'Unauthorized' },
        },
      },
    },
    '/api/order/place': {
      post: {
        tags: ['Orders'],
        summary: 'Place a new order (COD/standard)',
        responses: {
          200: { description: 'Order placed successfully' },
          401: { description: 'Unauthorized' },
        },
      },
    },
    '/api/order/stripe': {
      post: {
        tags: ['Orders'],
        summary: 'Place order using Stripe payment',
        responses: {
          200: { description: 'Stripe order/payment initiated' },
          401: { description: 'Unauthorized' },
        },
      },
    },
    '/api/order/userorders': {
      post: {
        tags: ['Orders'],
        summary: 'Get orders of the logged-in user',
        responses: {
          200: { description: 'User orders returned' },
          401: { description: 'Unauthorized' },
        },
      },
    },
    '/api/order/verifyStripe': {
      post: {
        tags: ['Orders'],
        summary: 'Verify a Stripe payment',
        responses: {
          200: { description: 'Payment verified' },
          400: { description: 'Verification failed' },
        },
      },
    },

    // Voice assistant
    '/api/voice': {
      post: {
        tags: ['Voice'],
        summary: 'Process a voice command',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
              },
            },
          },
        },
        responses: {
          200: { description: 'Voice command processed' },
        },
      },
    },

    // Chatbot
    '/api/chatbot': {
      post: {
        tags: ['Chatbot'],
        summary: 'Send prompt to Gemini chatbot',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
              },
            },
          },
        },
        responses: {
          200: { description: 'Chatbot response returned' },
        },
      },
    },
  },
};

export const setupSwagger = (app) => {
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
};

export default swaggerSpec;
