import connectDB from "@/lib/mongodb";
import User from "@/models/User";

export async function POST(request) {

    await connectDB();

    const { username, password } = await request.json();

    // console.log("Received Username:", username);
    // console.log("Received Password:", password);

    // const users = await User.collection.find({}).toArray();
    // console.log("Users from Collection:", users);

    const user = await User.findOne({
        username,
        password,
    }).lean();
    console.log("Matched User:", user);

    if (user) {
        return Response.json({
            success: true,
            message: "Login Successful",
        });
    }

    return Response.json({
        success: false,
        message: "Invalid Username or Password",
    });
}

export async function GET() {
    return Response.json(
        { success: false, message: "Method Not Allowed. Please use POST to login." },
        { status: 405 }
    );
}