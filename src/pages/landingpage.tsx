import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
const LandingPage = () => {
    const [email, setEmail] = useState('');
    const navigate = useNavigate();

    const handleEmailChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setEmail(event.target.value);
    };

    return (
        <div className="relative min-h-screen bg-black text-white font-sans overflow-hidden">
            {/* Background with random movie images */}
            <div
                className="absolute inset-0 w-full h-full bg-cover bg-center"
                style={{
                    backgroundImage:
                        "url(https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/f562aaf4-5dbb-4603-a32b-6ef6c2230136/dh0w8qv-9d8ee6b2-b41a-4681-ab9b-8a227560dc75.jpg/v1/fill/w_1280,h_720,q_75,strp/the_netflix_login_background__canada__2024___by_logofeveryt_dh0w8qv-fullview.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9NzIwIiwicGF0aCI6Ii9mL2Y1NjJhYWY0LTVkYmItNDYwMy1hMzJiLTZlZjZjMjIzMDEzNi9kaDB3OHF2LTlkOGVlNmIyLWI0MWEtNDY4MS1hYjliLThhMjI3NTYwZGM3NS5qcGciLCJ3aWR0aCI6Ijw9MTI4MCJ9XV0sImF1ZCI6WyJ1cm46c2VydmljZTppbWFnZS5vcGVyYXRpb25zIl19.FScrpAAFnKqBVKwe2syeiOww6mfH6avq-DRHZ_uFVNw)",
                    backgroundPosition: "center 30%",
                    filter: "blur(3px)",
                    transform: "scale(1.1)", // avoids blurry edges
                }}
            >
                {/* Dark overlay for better text readability */}
                <div className="absolute inset-0 bg-black/40 sm:bg-black/30 lg:bg-black/20"></div>
            </div>


            {/* Hero section with gradient overlay */}
            <div className="relative z-10 bg-gradient-to-t from-black via-black/80 to-transparent">
                {/* Navigation Bar */}
                <header className="fixed top-0 left-0 w-full z-20 p-4 md:p-6 flex justify-between items-center transition-all duration-300 ease-in-out">
                    {/* Netflix Logo */}
                    <h1 className="text-3xl font-bold text-red-600">CINEQUEST</h1>
                    {/* Sign In Button */}
                    <a href="#" className="bg-red-600 hover:bg-red-700 text-white font-bold py-1 px-4 text-base rounded transition-colors duration-300 ease-in-out">
                        Sign In
                    </a>
                </header>

                {/* Hero Content */}
                <div className="flex flex-col items-center justify-center min-h-screen px-4 py-24 text-center">
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight mb-4">
                        Unlimited movies, TV shows, and more.
                    </h1>
                    <h2 className="text-xl sm:text-2xl md:text-3xl mb-8">
                        Watch anywhere. Cancel anytime.
                    </h2>
                    <p className="text-lg md:text-xl font-light mb-4">
                        Ready to watch? Enter your email to create or restart your membership.
                    </p>

                    {/* Email Form */}
                    <form className="w-full max-w-lg flex flex-col sm:flex-row items-center justify-center gap-2">
                        <input
                            type="email"
                            placeholder="Email address"
                            value={email}
                            onChange={handleEmailChange}
                            className="w-full sm:w-2/3 md:w-full bg-black/70 border border-gray-500 rounded-md px-4 py-3 text-lg text-white focus:outline-none focus:ring-2 focus:ring-red-600 transition-colors duration-200"
                        />

                        <button
                            type="button"
                            onClick={() => navigate('/home')}
                            className="bg-red-600 hover:bg-red-700 text-white font-bold text-lg md:text-xl px-6 py-3 rounded-md flex items-center justify-center whitespace-nowrap transition-colors duration-300 ease-in-out"
                        >
                            Try 30 Days Free
                            <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </button>

                    </form>

                    {/* Offer text */}
                    <p className="mt-4 text-sm text-gray-400">
                        Only new members are eligible for this offer.
                    </p>
                </div>
            </div>
        </div >
    );
};


export default LandingPage;
