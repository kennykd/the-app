import { NextApiRequest, NextApiResponse } from 'next'
 
import { NextRequest, NextResponse } from "next/server";
import { adminAuth } from "@/lib/firebase/firebase-admin";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest, res: NextApiResponse) {
  const authorization = req.headers.get("Authorization");

  if (!authorization?.startsWith("Bearer ")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const idToken = authorization.split("Bearer ")[1];

  try {
    const decodedToken = await adminAuth.verifyIdToken(idToken, true);
    // Create new todo item in PostgreSQL Database
    res.writeHead(200, {
      "Access-Control-Allow-Methods": "POST",
      "Access-Control-Allow-Headers": "Content-Type, Authorization",
    });
    const toDo = await prisma.todo.create({
      data: {
        title: "New Todo",
        description: "This is a new todo item",
        completed: false,
        userId: decodedToken.uid,
      },
    });
    return NextResponse.json({ status: "success", toDoId: toDo.id });
  } catch (error) {
    console.error("Firebase auth error:", error);
    return NextResponse.json({ error: "Authentication failed" }, { status: 401 });
  }
}

// export default async function POST(req: NextApiRequest, res: NextApiResponse) {
//   res.writeHead(200, {
//     'Content-Type': 'text/event-stream',
//     'Cache-Control': 'no-store',
//   })
//   let i = 0
//   while (i < 10) {
//     res.write(`data: ${i}\n\n`)
//     i++
//     await new Promise((resolve) => setTimeout(resolve, 1000))
//   }
//   res.end()
// }