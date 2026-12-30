# Image Sharing App

A full-stack image-sharing web application where users can upload images and view them in a feed.

This project was built as a hands-on learning experience to understand backend development, REST APIs, database integration, file uploads, and cloud-based image storage.

## Features

- Upload images through the web interface.
- View uploaded images in a feed.
- Store post information in MongoDB.
- Upload and store images using ImageKit.
- Backend API built with Express.js.
- Frontend and backend integration.

## Tech Stack

**Frontend**
- React.js
- Vite
- CSS

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- Multer

**Cloud Storage**
- ImageKit

**API Testing**
- Postman

## Project Structure

```text
image-sharing/
│
├── Backend/
│   ├── src/
│   │   ├── db/
│   │   ├── models/
│   │   ├── services/
│   │   └── app.js
│   ├── server.js
│   └── package.json
│
├── Frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── index.css
│   └── package.json
│
└── README.md
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/amit-out/image-sharing.git
cd image-sharing
```

### 2. Backend Setup

```bash
cd Backend
npm install
```

Create a `.env` file in the Backend folder and add your required configuration:

```env
MONGO_URI=your_mongodb_connection_string
IMAGEKIT_PUBLIC_KEY=your_public_key
IMAGEKIT_PRIVATE_KEY=your_private_key
IMAGEKIT_URL_ENDPOINT=your_imagekit_url_endpoint
```

Use the exact variable names expected by your backend code.

Start the backend using the script defined in `Backend/package.json`.

### 3. Frontend Setup

Open another terminal:

```bash
cd Frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## What I Learned

Working on this project helped me understand:

- How REST APIs work using Express.js.
- How to connect a Node.js backend with MongoDB.
- How to use Mongoose for database operations.
- How to handle image uploads using Multer.
- How to integrate cloud image storage using ImageKit.
- How frontend and backend communicate.
- How to test API endpoints using Postman.

## Future Improvements

- User authentication and authorization.
- User-specific posts.
- Delete and manage uploaded posts.
- Better error handling and input validation.
- Further improvements to the user interface.

GitHub: [@amit-out](https://github.com/amit-out)
