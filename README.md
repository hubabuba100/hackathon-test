# Visit Counter App

A simple full-stack application that displays a visit counter. Built with React (Vite) frontend and Express backend, configured to work with Apache reverse proxy.

## 🚀 Features

- **React Frontend**: Built with Vite for fast development
- **Express Backend**: Simple REST API with visit counter
- **Apache Reverse Proxy Support**: Configured to work behind Apache
- **Responsive Design**: Beautiful gradient UI that works on all devices
- **Real-time Updates**: Refresh button to fetch latest visit count

## 📁 Project Structure

```
.
├── backend/                # Express backend server
│   ├── server.js          # Main server file
│   └── package.json       # Backend dependencies
├── frontend/              # React frontend
│   ├── src/
│   │   ├── App.jsx       # Main React component
│   │   ├── App.css       # Component styles
│   │   ├── main.jsx      # Entry point
│   │   └── index.css     # Global styles
│   ├── index.html        # HTML template
│   ├── vite.config.js    # Vite configuration
│   └── package.json      # Frontend dependencies
├── apache-config.conf    # Apache config for development
├── apache-config-production.conf  # Apache config for production
├── package.json          # Root package with scripts
└── README.md            # This file
```

## 🛠️ Installation

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Apache (if using reverse proxy)

### Install Dependencies

```bash
# Install all dependencies (backend + frontend)
npm run install:all

# Or install separately
npm run install:backend
npm run install:frontend
```

## 🏃 Running the Application

### Development Mode

You'll need two terminal windows:

**Terminal 1 - Backend:**
```bash
npm run dev:backend
```
Backend will run on http://localhost:3001

**Terminal 2 - Frontend:**
```bash
npm run dev:frontend
```
Frontend will run on http://localhost:5173

Visit http://localhost:5173 in your browser to see the app!

### Production Mode

**1. Build the frontend:**
```bash
npm run build:frontend
```

**2. Start the backend:**
```bash
npm run start:backend
```

**3. Serve the built frontend:**
The built files will be in `frontend/dist/`. You can serve them with Apache or any static file server.

## 🌐 Apache Reverse Proxy Setup

### Development Setup

1. Enable required Apache modules:
```bash
sudo a2enmod proxy
sudo a2enmod proxy_http
sudo a2enmod proxy_wstunnel
sudo a2enmod headers
sudo a2enmod rewrite
```

2. Copy the development configuration:
```bash
sudo cp apache-config.conf /etc/apache2/sites-available/visit-counter.conf
```

3. Edit the configuration file and update `ServerName` with your domain

4. Enable the site:
```bash
sudo a2ensite visit-counter
sudo systemctl restart apache2
```

### Production Setup

1. Build the frontend:
```bash
npm run build:frontend
```

2. Copy built files to web directory:
```bash
sudo mkdir -p /var/www/visit-counter
sudo cp -r frontend/dist /var/www/visit-counter/frontend/
```

3. Copy the production configuration:
```bash
sudo cp apache-config-production.conf /etc/apache2/sites-available/visit-counter-prod.conf
```

4. Edit the configuration and update paths/domains

5. Enable and restart:
```bash
sudo a2ensite visit-counter-prod
sudo systemctl restart apache2
```

6. Set up a process manager (PM2) for the backend:
```bash
npm install -g pm2
cd backend
pm2 start server.js --name visit-counter-backend
pm2 save
pm2 startup
```

## 🔧 Configuration

### Backend Environment Variables

Create a `.env` file in the `backend` directory (see `.env.example`):
```env
PORT=3001
NODE_ENV=development
```

### Frontend Proxy Configuration

The frontend is configured to proxy API requests to the backend in `vite.config.js`. This handles CORS in development.

## 📡 API Endpoints

- `GET /api/visit` - Increments and returns visit count
- `GET /api/health` - Health check endpoint

## 🎨 Customization

### Change Colors

Edit `frontend/src/App.css` to customize the gradient colors and design.

### Change Port

- **Backend**: Edit `PORT` in `backend/.env` or `backend/server.js`
- **Frontend**: Edit `server.port` in `frontend/vite.config.js`

## 🐛 Troubleshooting

### Frontend can't connect to backend

1. Make sure backend is running on port 3001
2. Check proxy configuration in `vite.config.js`
3. Check CORS settings in backend

### Apache reverse proxy not working

1. Verify Apache modules are enabled
2. Check Apache error logs: `sudo tail -f /var/log/apache2/error.log`
3. Ensure ports 3001 and 5173 are not blocked by firewall
4. Verify `ProxyPreserveHost On` is set

### Visit count resets

This is expected - the counter is stored in memory. For persistent storage, add a database.

## 📝 License

ISC

## 🤝 Contributing

Feel free to submit issues and pull requests!
