import type { NextAuthOptions, Session } from "next-auth";
import { getServerSession } from "next-auth";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import GoogleProvider from "next-auth/providers/google";
import EmailProvider from "next-auth/providers/email";
import { prisma } from "./db";
import { env, features } from "./env";
import { sendEmail, magicLinkEmail } from "./email";

const providers: NextAuthOptions["providers"] = [
  // Magic-link email. Works in demo: the link is logged to the server console.
  EmailProvider({
    from: env.email.from,
    maxAge: 24 * 60 * 60,
    async sendVerificationRequest({ identifier, url }) {
      const tmpl = magicLinkEmail(url);
      await sendEmail({ to: identifier, subject: tmpl.subject, html: tmpl.html, text: tmpl.text });
    },
  }),
];

if (features.google) {
  providers.push(
    GoogleProvider({
      clientId: env.auth.googleId,
      clientSecret: env.auth.googleSecret,
    })
  );
}

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma) as any,
  session: { strategy: "database" },
  secret: env.auth.secret,
  providers,
  pages: {
    signIn: "/login",
    verifyRequest: "/login?check=1",
  },
  callbacks: {
    async session({ session, user }) {
      if (session.user) {
        (session.user as any).id = user.id;
        (session.user as any).credits = (user as any).credits ?? 0;
      }
      return session;
    },
  },
};

export interface SessionUser {
  id: string;
  email?: string | null;
  name?: string | null;
  image?: string | null;
  credits?: number;
}

export async function getSession(): Promise<Session | null> {
  return getServerSession(authOptions);
}

export async function getCurrentUser(): Promise<SessionUser | null> {
  const session = await getSession();
  if (!session?.user) return null;
  return session.user as SessionUser;
}

export async function requireUser(): Promise<SessionUser> {
  const user = await getCurrentUser();
  if (!user) throw new Error("UNAUTHENTICATED");
  return user;
}
