import express from 'express';
import Url from '../models/url.model.js';

const router = express.Router();

// Redirect to original URL using shortCode
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    // Find the URL document by shortCode
    const urlDoc = await Url.findOne({ shortCode: id });

    if (!urlDoc) {
      // Return custom HTML for not found
      return res.status(404).send(`
        <html>
          <head>
            <title>404 Not Found</title>
            <style>
              body {
                margin: 0;
                height: 100vh;
                display: flex;
                justify-content: center;
                align-items: center;
                background-color: #000;
                color: #fff;
                font-family: Arial, sans-serif;
              }
              h1 {
                font-size: 3rem;
              }
            </style>
          </head>
          <body>
            <h1>404 - Short URL Not Found</h1>
          </body>
        </html>
      `);
    }

    // Increment clicks
    urlDoc.clicks += 1;
    await urlDoc.save();

    // Redirect to original URL
    res.redirect(urlDoc.originalUrl);
  } catch (error) {
    console.error("Error redirecting URL:", error);
    res.status(500).send(`
      <html>
        <head>
          <title>500 Internal Server Error</title>
          <style>
            body {
              margin: 0;
              height: 100vh;
              display: flex;
              justify-content: center;
              align-items: center;
              background-color: #000;
              color: #fff;
              font-family: Arial, sans-serif;
            }
            h1 {
              font-size: 2.5rem;
            }
          </style>
        </head>
        <body>
          <h1>500 - Internal Server Error</h1>
        </body>
      </html>
    `);
  }
});

export default router;
