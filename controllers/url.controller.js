import mongoose from "mongoose";
import Url from "../models/url.model.js";
import { nanoid } from "nanoid";
import QRCode from "qrcode";

export const createShortenForUrl = async (req, res) => {
  try {
    const { originalUrl } = req.body;

    if (!originalUrl ) {
      return res.status(400).json({ message: "Original URL and userId are required" });
    }

    // Generate a unique short code
    const shortCode = nanoid(8); // 8 characters
    const shortUrl = `${req.protocol}://${req.get("host")}/${shortCode}`;

    // Generate QR code as base64
    const qrCode = await QRCode.toDataURL(shortUrl);

    // Create a new URL document
    const newUrl = new Url({
      shortCode,
      originalUrl,
      shortUrl,
      qrCode,
      user: req.user._id,
    }); 

    await newUrl.save();

    res.status(201).json({
      message: "Short URL created successfully",
      data: newUrl,
    });
  } catch (error) {
    console.error("Error creating short URL:", error);
    res.status(500).json({ message: "Internal server error", error: error.message });
  }
};

export const getAllUrlsOfUser = async (req, res) => {
  try {
    const userId = req.user._id;
    console.log("User ID:", userId); // will log ObjectId('...') or string

    const urls = await Url.find({ user: userId }).sort({ createdAt: -1 });
    console.log(urls);
    
    return res.status(200).json({
      message: "URLs fetched successfully",
      data: urls,
    });
  } catch (error) {
    console.error("Error fetching user URLs:", error);
    return res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
};


export const getUniqueLink = async(req,res)=>{
  const {id} = req.params;
  try {
       const url = await Url.findById(id);
       if(!url){
        res.json("No results found")
       }
       return res.status(200).json(url);
  } catch (error) {
    return res.status(500).json({"message":"something went wrong"})
  }
}
