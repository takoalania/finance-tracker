import { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import { prisma } from '../prisma';
import { generateToken } from '../utils/jwt';
import { authSchema } from '../validation/auth';

export async function register(req: Request, res: Response) {
    const parse = authSchema.safeParse(req.body);
    if (!parse.success) return res.status(400).json({ error: parse.error.issues });

    const { email, password } = parse.data;

    const existing = await prisma.user.findUnique({ where: { email} });
    if (existing) return res.status(400).json({ error: 'User already exists' });

    const hashed = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
        data: { email, password: hashed },
    });

    const token = generateToken(user.id);
    res.status(201).json({ token });
}

export async function login(req: Request, res: Response) {
    const parse = authSchema.safeParse(req.body);
    if (!parse.success) return res.status(400).json({ error: parse.error.issues });

    const { email, password } = parse.data;

    const user = await prisma.user.findUnique({ where: {email} });
    if (!user) return res.status(401).json({ error: 'Invalid credentials'});

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(401).json({ error: 'Invalid credentials'});

    const token = generateToken(user.id);
    res.status(200).json({ token });
}