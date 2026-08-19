import type { Request, Response } from "express";
import { prisma } from "../utils/prisma";
import { generateCode } from "../utils/generateCode";

export const createShortUrl = async (
  req: Request,
  res: Response
) => {
  const { url } = req.body;

  if (!url) {
    return res.status(400).json({
      message: "URL is required"
    });
  }

  const shortCode = generateCode();

  const record = await prisma.url.create({
    data: {
      shortCode,
      originalUrl: url
    }
  });

  return res.status(201).json({
    shortUrl: `http://localhost:3000/${record.shortCode}`
  });
};

export const redirectUrl = async (
  req: Request,
  res: Response
) => {
  const shortCode = String(req.params.shortCode);

  const url = await prisma.url.findUnique({
    where: {
      shortCode,
    },
  });

  if (!url) {
    return res.status(404).json({
      message: "Short URL not found",
    });
  }

  await prisma.url.update({
    where: {
      shortCode,
    },
    data: {
      clickCount: {
        increment: 1,
      },
    },
  });

  return res.redirect(url.originalUrl);
};