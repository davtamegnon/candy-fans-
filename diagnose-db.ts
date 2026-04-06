import { PrismaClient } from '@prisma/client';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';

const adapter = new PrismaBetterSqlite3({ url: "prisma/dev.db" });
const prisma = new PrismaClient({ adapter });

async function diagnose() {
    console.log("--- Database Diagnostic ---");
    const userCount = await prisma.user.count();
    const creatorCount = await prisma.creator.count();
    const messageCount = await prisma.message.count();

    console.log(`Users: ${userCount}`);
    console.log(`Creators: ${creatorCount}`);
    console.log(`Messages: ${messageCount}`);

    const creators = await prisma.creator.findMany({ include: { user: true } });
    console.log("\nCreators and their User IDs:");
    creators.forEach(c => {
        console.log(`- Creator: ${c.displayName} (ID: ${c.id}) -> User ID: ${c.userId} (User Exists: ${!!c.user})`);
    });

    const messages = await prisma.message.findMany({ take: 5 });
    console.log("\nSample Messages:");
    messages.forEach(m => {
        console.log(`- Msg: ${m.id} | Sender: ${m.senderId} | Receiver: ${m.receiverId} | Creator: ${m.creatorId}`);
    });

    await prisma.$disconnect();
}

diagnose();
