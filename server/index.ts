import 'dotenv/config';
import { put } from '@vercel/blob';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import express, { type NextFunction, type Request, type Response } from 'express';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';
import multer from 'multer';
import { CONTACT_EMAIL, DEFAULT_PORTFOLIO_CONTENT } from '../src/data/content.js';
import { PortfolioItemModel, ProfileModel } from './models.js';

const app = express();
const contentClients = new Set<Response>();
const port = Number(process.env.PORT ?? 3001);
const jwtSecret = process.env.JWT_SECRET ?? '';
const isVercel = Boolean(process.env.VERCEL);
app.set('trust proxy', isVercel ? 1 : false);
const uploadDirectory = path.resolve(process.env.UPLOAD_DIR ?? 'uploads');
const frontendDirectory = path.resolve('dist');
let databasePromise: Promise<void> | null = null;

const CONTENT_SECTIONS = [
  'countries',
  'institutions',
  'gallery',
  'projects',
  'contributions',
  'education',
  'publications',
  'publicationCertificates',
  'researchInterests',
  'conferences',
  'companies',
  'partnerTypes',
  'testimonials',
] as const;
type ContentSection = (typeof CONTENT_SECTIONS)[number];
type AuthenticatedRequest = Request & { adminEmail?: string };

function requiredEnvironment() {
  const missing = [
    ...(!process.env.MONGODB_URI?.trim() && !process.env.MONGO_URI?.trim() ? ['MONGODB_URI or MONGO_URI'] : []),
    ...['ADMIN_EMAIL', 'ADMIN_PASSWORD', 'JWT_SECRET'].filter((name) => !process.env[name]),
  ];
  if (missing.length) throw new Error(`Missing required environment variables: ${missing.join(', ')}`);
  if (jwtSecret.length < 32) throw new Error('JWT_SECRET must be at least 32 characters long.');
  if ((process.env.ADMIN_PASSWORD ?? '').length < 12) throw new Error('ADMIN_PASSWORD must be at least 12 characters long.');
}

function isContentSection(value: string): value is ContentSection {
  return CONTENT_SECTIONS.includes(value as ContentSection);
}

function routeParameter(value: string | string[]) {
  return Array.isArray(value) ? value[0] ?? '' : value;
}

function toStoredData(section: ContentSection, value: unknown) {
  if (['researchInterests', 'contributions'].includes(section) && typeof value === 'string') return value;
  return value;
}

function adminItem(document: { _id: mongoose.Types.ObjectId; order: number; data: unknown }) {
  const value = typeof document.data === 'string' ? { value: document.data } : document.data;
  return { ...(value as Record<string, unknown>), recordId: document._id.toString(), order: document.order };
}

async function ensureBiogasGalleryStory() {
  const story = DEFAULT_PORTFOLIO_CONTENT.gallery.find((item) => item.title === 'Biogas & Community Renewable Energy');
  if (!story || await PortfolioItemModel.exists({ section: 'gallery', 'data.title': story.title })) return;

  const order = await PortfolioItemModel.countDocuments({ section: 'gallery' });
  await PortfolioItemModel.create({ section: 'gallery', order, data: story });
}

async function ensureEconomicsCandidate() {
  const education = DEFAULT_PORTFOLIO_CONTENT.education.find(
    (item) => item.institution === 'Charisma University' && item.field === 'Economics',
  );
  if (!education) return;

  const targetOrder = 2;
  const existing = await PortfolioItemModel.findOne({
    section: 'education',
    'data.institution': education.institution,
    'data.field': education.field,
  });
  if (existing) {
    if (existing.order > targetOrder) {
      await PortfolioItemModel.updateMany(
        { section: 'education', order: { $gte: targetOrder, $lt: existing.order } },
        { $inc: { order: 1 } },
      );
    } else if (existing.order < targetOrder) {
      await PortfolioItemModel.updateMany(
        { section: 'education', order: { $gt: existing.order, $lte: targetOrder } },
        { $inc: { order: -1 } },
      );
    }
    await PortfolioItemModel.updateOne(
      { _id: existing._id },
      { $set: { order: targetOrder, 'data.logo': education.logo } },
    );
    return;
  }

  await PortfolioItemModel.updateMany(
    { section: 'education', order: { $gte: targetOrder } },
    { $inc: { order: 1 } },
  );
  await PortfolioItemModel.create({ section: 'education', order: targetOrder, data: education });
}

async function ensureProfilePhotos() {
  const profile = await ProfileModel.findOne({ key: 'main' }).lean();
  if (!profile) return;

  const data = profile.data as Record<string, unknown> | undefined;
  const updates: Record<string, string> = {};
  if (data?.photo === '/image.png') updates['data.photo'] = DEFAULT_PORTFOLIO_CONTENT.profile.photo;
  if (typeof data?.aboutPhoto !== 'string' || !data.aboutPhoto) {
    updates['data.aboutPhoto'] = DEFAULT_PORTFOLIO_CONTENT.profile.aboutPhoto;
  }
  if (Object.keys(updates).length) {
    await ProfileModel.updateOne({ key: 'main' }, { $set: updates });
  }
}

async function ensureHomepageStats() {
  const profile = await ProfileModel.findOne({ key: 'main' }).lean();
  if (!profile) return;

  const data = profile.data as Record<string, unknown> | undefined;
  const updates: Record<string, unknown> = {};

  if (Array.isArray(data?.heroStats)) {
    const heroStats = data.heroStats as Array<{ value?: number; label?: string }>;
    updates['data.heroStats'] = heroStats.map((stat) => {
      if (stat.label === 'Companies Led') return { ...stat, value: 7 };
      if (stat.label === 'Countries Visited') return { ...stat, value: 40 };
      return stat;
    });
  }

  const about = data?.about as { stats?: Array<{ value?: number; suffix?: string; label?: string }> } | undefined;
  if (Array.isArray(about?.stats)) {
    updates['data.about.stats'] = about.stats.map((stat) => {
      if (stat.label === 'Companies Led') return { ...stat, value: 7 };
      if (stat.label === 'Countries Engaged' || stat.label === 'Countries Visited') {
        return { ...stat, value: 40, suffix: '+', label: 'Countries Engaged' };
      }
      return stat;
    });
  }

  if (Object.keys(updates).length) {
    await ProfileModel.updateOne({ key: 'main' }, { $set: updates });
  }
}

async function seedPortfolio() {
  const defaultData = DEFAULT_PORTFOLIO_CONTENT;
  const milestone = defaultData.gallery.find((story) => story.title === 'LIUTEBM Doctoral Milestone');
  const milestonePhoto = milestone?.photos[0];
  if (milestone && milestonePhoto) {
    await PortfolioItemModel.updateOne(
      {
        section: 'gallery',
        'data.title': milestone.title,
        'data.photos.0.image': '/gallery/biruk-liutebm-regalia.jpeg',
      },
      { $set: { 'data.photos.0': milestonePhoto } },
    );
  }
  if (await ProfileModel.exists({ key: 'main' })) {
    await ensureProfilePhotos();
    await ensureHomepageStats();
    await ensureBiogasGalleryStory();
    await ensureEconomicsCandidate();
    return;
  }

  for (const section of CONTENT_SECTIONS) {
    const defaults = defaultData[section] as unknown[];
    if (await PortfolioItemModel.exists({ section })) continue;
    await PortfolioItemModel.insertMany(
      defaults.map((data, order) => ({ section, order, data: toStoredData(section, data) })),
    );
  }
  await ProfileModel.updateOne(
    { key: 'main' },
    { $setOnInsert: { key: 'main', data: defaultData.profile } },
    { upsert: true },
  );
  await ensureProfilePhotos();
  await ensureBiogasGalleryStory();
  await ensureEconomicsCandidate();
}

async function publicSnapshot() {
  const profile = await ProfileModel.findOne({ key: 'main' }).lean();
  const result: Record<string, unknown> = {
    ...DEFAULT_PORTFOLIO_CONTENT,
    profile: profile?.data ?? DEFAULT_PORTFOLIO_CONTENT.profile,
  };
  const documents = await PortfolioItemModel.find().sort({ section: 1, order: 1 }).lean();
  for (const section of CONTENT_SECTIONS) result[section] = [];
  for (const document of documents) {
    (result[document.section] as unknown[]).push(document.data);
  }
  return result;
}

function broadcastContentUpdate() {
  for (const client of contentClients) client.write('event: content-update\ndata: {}\n\n');
}

function requireAdmin(request: Request, response: Response, next: NextFunction) {
  const authorization = request.header('authorization') ?? '';
  const [scheme, token] = authorization.split(' ');
  if (scheme !== 'Bearer' || !token) {
    response.status(401).json({ error: 'Admin authentication is required.' });
    return;
  }

  try {
    const claims = jwt.verify(token, jwtSecret);
    if (typeof claims === 'string' || typeof claims.email !== 'string') {
      response.status(401).json({ error: 'The admin session is invalid or expired.' });
      return;
    }
    (request as AuthenticatedRequest).adminEmail = claims.email;
    next();
  } catch {
    response.status(401).json({ error: 'The admin session is invalid or expired.' });
  }
}

function asyncRoute(handler: (request: Request, response: Response) => Promise<void>) {
  return (request: Request, response: Response, next: NextFunction) => {
    void handler(request, response).catch(next);
  };
}

const allowedImageTypes: Record<string, string> = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
  'image/avif': '.avif',
  'image/gif': '.gif',
};
class ImageTypeError extends Error {}
class ContentValidationError extends Error {}

function isAllowedContentUrl(value: string, key: string) {
  if (!value) return true;
  if (['website', 'linkedin'].includes(key)) return /^https?:\/\//i.test(value);
  return /^https?:\/\//i.test(value) || (value.startsWith('/') && !value.startsWith('//'));
}

function validateContentUrls(value: unknown, key = '') {
  if (typeof value === 'string' && /^(image|logo|avatar|photo|aboutPhoto|flagImage|website|linkedin)$/i.test(key)) {
    if (!isAllowedContentUrl(value, key)) {
      throw new ContentValidationError(`${key} must use an https://, http://, or local site path URL.`);
    }
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((item) => validateContentUrls(item, key));
    return;
  }
  if (value && typeof value === 'object') {
    Object.entries(value).forEach(([childKey, childValue]) => validateContentUrls(childValue, childKey));
  }
}

function validateCollectionData(section: ContentSection, value: unknown) {
  if (['researchInterests', 'contributions'].includes(section) && typeof value === 'string' && value.trim()) return;
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new ContentValidationError('Content item must be a non-empty object.');
  }
  validateContentUrls(value);
}

const upload = multer({
  storage: isVercel
    ? multer.memoryStorage()
    : multer.diskStorage({
      destination: (_request, _file, callback) => callback(null, uploadDirectory),
      filename: (_request, file, callback) => callback(null, `${crypto.randomUUID()}${allowedImageTypes[file.mimetype] ?? ''}`),
    }),
  limits: { fileSize: 10 * 1024 * 1024, files: 12 },
  fileFilter: (_request, file, callback) => {
    if (!allowedImageTypes[file.mimetype]) {
      callback(new ImageTypeError('Upload a JPEG, PNG, WebP, AVIF, or GIF image.'));
      return;
    }
    callback(null, true);
  },
});

app.disable('x-powered-by');
const supabaseOrigin = process.env.VITE_SUPABASE_URL ? new URL(process.env.VITE_SUPABASE_URL).origin : undefined;
app.use(helmet({
  crossOriginResourcePolicy: { policy: 'cross-origin' },
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
      fontSrc: ["'self'", 'https://fonts.gstatic.com', 'data:'],
      imgSrc: ["'self'", 'data:', 'blob:', 'https:'],
      connectSrc: ["'self'", ...(supabaseOrigin ? [supabaseOrigin] : [])],
      objectSrc: ["'none'"],
      frameAncestors: ["'none'"],
      baseUri: ["'self'"],
    },
  },
}));
app.use(express.json({ limit: '2mb' }));
if (!isVercel) {
  fs.mkdirSync(uploadDirectory, { recursive: true });
  app.use('/uploads', express.static(uploadDirectory, { dotfiles: 'deny', maxAge: '1d' }));
}

app.post(
  '/api/contact',
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    handler: (_request, response) => response.status(429).json({
      error: 'Too many contact submissions. Please wait before trying again.',
    }),
  }),
  asyncRoute(async (request, response) => {
    if (typeof request.body !== 'object' || request.body === null || Array.isArray(request.body)) {
      response.status(400).json({ error: 'Enter valid contact form details.' });
      return;
    }

    const body = request.body as Record<string, unknown>;
    if (typeof body.website === 'string' && body.website.trim()) {
      response.status(200).json({ success: true });
      return;
    }

    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const organization = typeof body.organization === 'string' ? body.organization.trim() : '';
    const subject = typeof body.subject === 'string' ? body.subject : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';
    const inquiryTypes = [
      'Academic & Research Collaboration',
      'Business & Investment Partnership',
      'Climate & Development Projects',
      'Media & Speaking Invitation',
      'Other Inquiry',
    ];
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const hasHeaderControls = (value: string) => Array.from(value).some((character) => {
      const code = character.charCodeAt(0);
      return code <= 0x1f || code === 0x7f;
    });

    if (
      !name || name.length > 120 || hasHeaderControls(name)
      || !validEmail || email.length > 254 || hasHeaderControls(email)
      || organization.length > 200 || hasHeaderControls(organization)
      || !inquiryTypes.includes(subject)
      || !message || message.length > 5000
    ) {
      response.status(400).json({ error: 'Check the required fields and try again.' });
      return;
    }

    const apiKey = process.env.RESEND_API_KEY?.trim();
    const from = process.env.RESEND_FROM_EMAIL?.trim() || 'Dr. Biruk Tesfaye Alemu <website@drbiruktesfaye.com>';
    if (!apiKey) {
      console.error('Contact email is unavailable: RESEND_API_KEY is not configured.');
      response.status(503).json({ error: 'Contact email service is not configured.' });
      return;
    }

    let resendResponse: globalThis.Response;
    try {
      resendResponse = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from,
          to: [CONTACT_EMAIL],
          reply_to: email,
          subject: 'New Website Inquiry – Dr. Biruk Tesfaye Alemu',
          text: [
            'New Contact Form Submission',
            '',
            `Full Name: ${name}`,
            '',
            `Email Address: ${email}`,
            '',
            `Organization: ${organization || 'Not provided'}`,
            '',
            `Inquiry Type: ${subject}`,
            '',
            'Message:',
            message,
            '',
            'Website: drbiruktesfaye.com',
          ].join('\n'),
        }),
        signal: AbortSignal.timeout(10_000),
      });
    } catch (error) {
      console.error('Resend contact email request failed.', error);
      response.status(502).json({ error: 'Contact email service could not be reached.' });
      return;
    }

    if (!resendResponse.ok) {
      let resendResponseBody = '';
      try {
        resendResponseBody = await resendResponse.text();
      } catch {
        // Ignore parsing errors
      }
      console.error('Resend rejected a contact email request.', {
        status: resendResponse.status,
        requestId: resendResponse.headers.get('x-resend-id'),
        response: resendResponseBody,
      });
      response.status(502).json({ error: 'Contact email service could not accept the message.' });
      return;
    }

    response.status(200).json({ success: true });
  }),
);

app.use('/api', (_request, _response, next) => {
  void connectToDatabase().then(() => next()).catch(next);
});

app.get('/api/health', (_request, response) => response.json({ status: 'ok' }));
app.get('/api/content', asyncRoute(async (_request, response) => {
  response.set('Cache-Control', 'no-store');
  response.json(await publicSnapshot());
}));
app.get('/api/content/events', (request, response) => {
  response.set({
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache, no-transform',
    Connection: 'keep-alive',
    'X-Accel-Buffering': 'no',
  });
  response.flushHeaders();
  response.write(': connected\n\n');
  contentClients.add(response);
  const heartbeat = setInterval(() => response.write(': keep-alive\n\n'), 25_000);
  request.on('close', () => {
    clearInterval(heartbeat);
    contentClients.delete(response);
  });
});

app.post(
  '/api/auth/login',
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    handler: (_request, response) => response.status(429).json({
      error: 'Too many login attempts. Please wait 15 minutes before trying again.',
    }),
  }),
  asyncRoute(async (request, response) => {
    const { email, password } = request.body as { email?: unknown; password?: unknown };
    if (typeof email !== 'string' || typeof password !== 'string' || email.length > 254 || password.length > 256) {
      response.status(400).json({ error: 'Enter a valid admin email and password.' });
      return;
    }
    const expectedEmail = process.env.ADMIN_EMAIL ?? '';
    const expectedPassword = process.env.ADMIN_PASSWORD ?? '';
    const emailBuffer = Buffer.from(email.trim().toLowerCase());
    const expectedEmailBuffer = Buffer.from(expectedEmail.trim().toLowerCase());
    const passwordBuffer = Buffer.from(password);
    const expectedPasswordBuffer = Buffer.from(expectedPassword);
    const emailMatches = emailBuffer.length === expectedEmailBuffer.length
      && crypto.timingSafeEqual(emailBuffer, expectedEmailBuffer);
    const passwordMatches = passwordBuffer.length === expectedPasswordBuffer.length
      && crypto.timingSafeEqual(passwordBuffer, expectedPasswordBuffer);

    if (!(emailMatches && passwordMatches)) {
      response.status(401).json({ error: 'The email or password is incorrect.' });
      return;
    }

    const token = jwt.sign({ email: expectedEmail }, jwtSecret, { expiresIn: '1h', issuer: 'dr-biruk-portfolio' });
    response.json({ token, expiresIn: 3600 });
  }),
);

app.use('/api/admin', requireAdmin);

app.get('/api/admin/content', asyncRoute(async (_request, response) => {
  const profile = await ProfileModel.findOne({ key: 'main' }).lean();
  const documents = await PortfolioItemModel.find().sort({ section: 1, order: 1 }).lean();
  response.json({
    profile: profile?.data ?? DEFAULT_PORTFOLIO_CONTENT.profile,
    sections: Object.fromEntries(CONTENT_SECTIONS.map((section) => [
      section,
      documents.filter((document) => document.section === section).map(adminItem),
    ])),
  });
}));

app.put('/api/admin/content/profile', asyncRoute(async (request, response) => {
  if (!request.body || typeof request.body !== 'object' || Array.isArray(request.body)) {
    throw new ContentValidationError('Profile content must be an object.');
  }
  validateContentUrls(request.body);
  if (!Array.isArray(request.body.heroStats) || !request.body.about || !Array.isArray(request.body.about.paragraphs)
    || !Array.isArray(request.body.about.stats)) {
    throw new ContentValidationError('Profile details, About paragraphs, About statistics, and hero statistics are required.');
  }
  const profile = await ProfileModel.findOneAndUpdate(
    { key: 'main' },
    { $set: { data: request.body } },
    { new: true, upsert: true, runValidators: true },
  ).lean();
  broadcastContentUpdate();
  response.json({ profile: profile?.data });
}));

app.get('/api/admin/content/:section', asyncRoute(async (request, response) => {
  const sectionName = routeParameter(request.params.section);
  if (!isContentSection(sectionName)) {
    response.status(404).json({ error: 'Content section not found.' });
    return;
  }
  const documents = await PortfolioItemModel.find({ section: sectionName }).sort({ order: 1 }).lean();
  response.json(documents.map(adminItem));
}));

app.post('/api/admin/content/:section', asyncRoute(async (request, response) => {
  const sectionName = routeParameter(request.params.section);
  if (!isContentSection(sectionName)) {
    response.status(404).json({ error: 'Content section not found.' });
    return;
  }
  const currentCount = await PortfolioItemModel.countDocuments({ section: sectionName });
  const data = toStoredData(sectionName, request.body?.value ?? request.body);
  validateCollectionData(sectionName, data);
  const item = await PortfolioItemModel.create({ section: sectionName, order: currentCount, data });
  broadcastContentUpdate();
  response.status(201).json(adminItem(item));
}));

app.put('/api/admin/content/:section/:id', asyncRoute(async (request, response) => {
  const sectionName = routeParameter(request.params.section);
  if (!isContentSection(sectionName)) {
    response.status(404).json({ error: 'Content section not found.' });
    return;
  }
  const body = request.body as Record<string, unknown>;
  const value = { ...body };
  delete value.recordId;
  delete value.order;
  const data = toStoredData(sectionName, ['researchInterests', 'contributions'].includes(sectionName) ? value.value : value);
  validateCollectionData(sectionName, data);
  if (!mongoose.isValidObjectId(request.params.id)) {
    response.status(404).json({ error: 'Content item not found.' });
    return;
  }
  const item = await PortfolioItemModel.findOneAndUpdate(
    { _id: request.params.id, section: sectionName },
    { $set: { data } },
    { new: true, runValidators: true },
  ).lean();
  if (!item) {
    response.status(404).json({ error: 'Content item not found.' });
    return;
  }
  broadcastContentUpdate();
  response.json(adminItem(item));
}));

app.delete('/api/admin/content/:section/:id', asyncRoute(async (request, response) => {
  const sectionName = routeParameter(request.params.section);
  if (!isContentSection(sectionName)) {
    response.status(404).json({ error: 'Content section not found.' });
    return;
  }
  if (!mongoose.isValidObjectId(request.params.id)) {
    response.status(404).json({ error: 'Content item not found.' });
    return;
  }
  const item = await PortfolioItemModel.findOneAndDelete({ _id: request.params.id, section: sectionName });
  if (!item) {
    response.status(404).json({ error: 'Content item not found.' });
    return;
  }
  await PortfolioItemModel.updateMany(
    { section: sectionName, order: { $gt: item.order } },
    { $inc: { order: -1 } },
  );
  broadcastContentUpdate();
  response.status(204).end();
}));

app.patch('/api/admin/content/:section/reorder', asyncRoute(async (request, response) => {
  const sectionName = routeParameter(request.params.section);
  if (!isContentSection(sectionName)) {
    response.status(404).json({ error: 'Content section not found.' });
    return;
  }
  const ids = request.body?.ids;
  const documents = await PortfolioItemModel.find({ section: sectionName }).select('_id').lean();
  if (!Array.isArray(ids) || ids.length !== documents.length || new Set(ids).size !== ids.length
    || ids.some((id: unknown) => typeof id !== 'string')
    || documents.some((document) => !ids.includes(document._id.toString()))) {
    response.status(400).json({ error: 'Provide each item ID exactly once to reorder this section.' });
    return;
  }
  await Promise.all(ids.map((id: string, order: number) =>
    PortfolioItemModel.updateOne({ _id: id, section: sectionName }, { $set: { order } }),
  ));
  broadcastContentUpdate();
  response.json({ success: true });
}));

app.post('/api/admin/upload', upload.array('images', 12), (request, response) => {
  const files = request.files as Express.Multer.File[] | undefined;
  if (!files?.length) {
    response.status(400).json({ error: 'Choose at least one image to upload.' });
    return;
  }
  if (!isVercel) {
    response.status(201).json({ urls: files.map((file) => `/uploads/${file.filename}`) });
    return;
  }
  void Promise.all(files.map(async (file) => {
    const extension = allowedImageTypes[file.mimetype];
    const blob = await put(`portfolio-uploads/${crypto.randomUUID()}${extension}`, file.buffer, {
      access: 'public',
      addRandomSuffix: true,
      contentType: file.mimetype,
    });
    return blob.url;
  })).then((urls) => response.status(201).json({ urls })).catch((error: unknown) => {
    console.error('Portfolio image upload failed.', error);
    response.status(500).json({ error: 'Image upload failed. Check Vercel Blob storage configuration.' });
  });
});

app.use('/api', (_request, response) => response.status(404).json({ error: 'API route not found.' }));
if (fs.existsSync(frontendDirectory)) {
  app.use(express.static(frontendDirectory));
  app.get(/.*/, (_request, response) => response.sendFile(path.join(frontendDirectory, 'index.html')));
}

app.use((error: unknown, _request: Request, response: Response, next: NextFunction) => {
  void next;
  if (error instanceof multer.MulterError) {
    response.status(error.code === 'LIMIT_FILE_SIZE' ? 413 : 400).json({ error: error.message });
    return;
  }
  if (error instanceof ImageTypeError) {
    response.status(400).json({ error: error.message });
    return;
  }
  if (error instanceof ContentValidationError) {
    response.status(400).json({ error: error.message });
    return;
  }
  console.error('Portfolio API request failed.', error);
  response.status(500).json({ error: 'Unexpected server error.' });
});

async function connectToDatabase() {
  requiredEnvironment();
  if (mongoose.connection.readyState === 1) return;
  if (!databasePromise) {
    const mongoUri = process.env.MONGODB_URI?.trim() || process.env.MONGO_URI?.trim();
    databasePromise = mongoose.connect(mongoUri!).then(async () => {
      await seedPortfolio();
    }).then(() => undefined).catch((error: unknown) => {
      databasePromise = null;
      throw error;
    });
  }
  await databasePromise;
}

export default app;

if (!isVercel) {
  connectToDatabase().then(() => {
    app.listen(port, () => console.log(`Portfolio API listening on http://localhost:${port}`));
  }).catch((error: unknown) => {
    console.error('Portfolio server could not start.', error);
    process.exitCode = 1;
  });
}
