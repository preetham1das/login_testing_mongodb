// import connectDB from "@/lib/mongodb";
// import User from "@/models/User";

// export async function POST(request) {
//     await connectDB();

//     const { username, password } = await request.json();

//     const existingUser = await User.findOne({ username });

//     if (existingUser) {
//         return Response.json({
//             success: false,
//             message: "Username already exists",
//         });
//     }

//     await User.create({
//         username,
//         password,
//     });

//     return Response.json({
//         success: true,
//         message: "Signup Successful",
//     });
// }           


import connectDB from "@/lib/mongodb";
import User from "@/models/User";

export async function GET() {
    return Response.json({
        message: "Signup API Working",
    });
}

export async function POST(request) {
    await connectDB();

    const { username, password } = await request.json();

    const existingUser = await User.findOne({ username });

    if (existingUser) {
        return Response.json({
            success: false,
            message: "Username already exists",
        });
    }

    await User.create({
        username,
        password,
    });

    return Response.json({
        success: true,
        message: "Signup Successful",
    });
}