import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";

const handler = NextAuth({
    providers: [
        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID || "MOCK_GOOGLE_ID",
            clientSecret: process.env.GOOGLE_CLIENT_SECRET || "MOCK_GOOGLE_SECRET",
        }),
    ],
    callbacks: {
        async session({ session, token }) {
            // Add custom role logic here (e.g., check email against admin list)
            const adminEmails = ["admin@navitron.com", "ceo@navitron.com"];
            if (session.user && session.user.email) {
                (session.user as any).role = adminEmails.includes(session.user.email) ? 'admin' : 'customer';
            }
            return session;
        },
    },
    pages: {
        signIn: '/login',
    },
    session: {
        strategy: "jwt",
    },
});

export { handler as GET, handler as POST };
