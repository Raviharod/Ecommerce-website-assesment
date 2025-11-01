import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signup() {
    const navigate = useNavigate();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        const data = { name, email, password };

        try {
            const res = await fetch("http://localhost:3000/signup", {
                method: "POST", 
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            });

            const result = await res.json();

            if (res.ok) {
                alert("Signup Successful");
                navigate("/"); 
            } else {
                alert(result.message || "Signup failed");
            }
        } catch (error) {
            console.error("Error during signup:", error);
            alert("Something went wrong. Please try again.");
        }
    };

    return (
        <>
            <div className="w-full h-auto flex items-center justify-center md:gap-10 gap-4 p-4 flex-wrap">
                <div>
                    <img className="w-xl" src="https://www.shutterstock.com/image-vector/3d-shopping-cart-percentages-concepts-600nw-2659202387.jpg" alt="" />
                </div>
                <div className="min-h-screen flex items-center justify-center">
                    <div className="w-full max-w-sm bg-white rounded-2xl  p-8">
                        <h2 className="text-2xl font-semibold text-center mb-2">
                            Create an account
                        </h2>
                        <p className="text-sm text-gray-500 text-center mb-6">
                            Enter your details below
                        </p>

                        <form className="space-y-4" onSubmit={handleSubmit}>
                            <input
                                type="text"
                                placeholder="Name"
                                className="w-full border border-gray-300 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-red-400"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                            />
                            <input
                                type="email"
                                placeholder="Email or Phone Number"
                                className="w-full border border-gray-300 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-red-400"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                            <input
                                type="password"
                                placeholder="Password"
                                className="w-full border border-gray-300 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-red-400"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />

                            <button
                                type="submit"
                                className="w-full bg-red-500 text-white py-2.5 rounded-lg hover:bg-red-600 transition"
                            >
                                Create Account
                            </button>
                        </form>

                        <button className="mt-4 w-full flex items-center justify-center gap-2 border border-gray-300 py-2.5 rounded-lg hover:bg-gray-100 transition" type="submit">
                            <img
                                src="https://www.svgrepo.com/show/475656/google-color.svg"
                                alt="Google"
                                className="w-5 h-5"
                            />
                            <span>Sign up with Google</span>
                        </button>
                    </div>
                </div>
            </div>

        </>
    )
}

export default Signup;