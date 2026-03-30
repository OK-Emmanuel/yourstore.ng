import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import bcrypt from "bcryptjs";
import { registerSchema } from "@/lib/validations/auth";
import { generateSlug } from "@/lib/utils";

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();

        // Validate input
        const validatedData = registerSchema.parse(body);

        // Check if user already exists
        const existingUser = await prisma.user.findUnique({
            where: { email: validatedData.email },
        });

        if (existingUser) {
            return NextResponse.json(
                { message: "Email already registered" },
                { status: 400 }
            );
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(validatedData.password, 10);

        // Create user
        const user = await prisma.user.create({
            data: {
                name: validatedData.name,
                email: validatedData.email,
                phone: validatedData.phone,
                password: hashedPassword,
            },
        });

        // Create default store for the user
        const slug = generateSlug(validatedData.name);
        await prisma.store.create({
            data: {
                userId: user.id,
                name: `${validatedData.name}'s Store`,
                slug: `${slug}-${Date.now().toString(36)}`,
            },
        });

        return NextResponse.json(
            { message: "Registration successful" },
            { status: 201 }
        );
    } catch (error: any) {
        console.error("Registration error:", error);

        if (error.name === "ZodError") {
            return NextResponse.json(
                { message: "Invalid input", errors: error.errors },
                { status: 400 }
            );
        }

        return NextResponse.json(
            { message: "Registration failed" },
            { status: 500 }
        );
    }
}
