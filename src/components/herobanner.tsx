import React from "react";
import PosterCarousel from "./poster";


const HeroBanner: React.FC = () => {
    return (
        <div className="relative flex items-end justify-center sm:justify-start p-6 sm:p-10 min-h-[60vh] sm:min-h-[70vh] lg:min-h-[90vh] w-full overflow-hidden">

            {/* Background Image with Blur */}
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

            {/* Foreground Content */}
            <div className="relative text-center left-[110px] bottom-[10px] md:top-[-40px] md:left-[110px]  lg:text-left max-w-xl space-y-4 sm:space-y-6 lg:space-y-8  sm:ml-12">
                <h1 className="text-3xl sm:text-4xl  md:text-5xl lg:text-6xl font-extrabold text-red-600 mb-[150px] md:text-center md:ml-[140px]  md:mb-[215px]  lg:mb-[215px] lg:ml-[215px]  xl:ml-[30px] xl:relative xl:left-[88%] xl:top-0">CINEQUEST</h1> 
                {/* Title */}

                <h1 className="flex items-center   text-3xl sm:text-4xl lg:text-6xl font-extrabold text-white">
                    Money
                    <span className="bg-red-600 px-2 py-1 rounded-md ml-2 inline-block">
                        Heist
                    </span>
                </h1>

                {/* Subtitle */}
                <h2 className="text-xl text-center sm:text-left lg:text-left sm:text-2xl lg:text-4xl font-semibold text-white">
                    Part 4
                </h2>

                <p className="text-sm sm:text-base lg:text-lg text-gray-200 flex flex-wrap items-center gap-2">
                    <span className="font-bold bg-yellow-500 text-white px-2 py-1 rounded-md">
                        IMDb
                    </span>
                    <span className="text-white">8.8/10</span>
                    <span className="text-lg font-bold text-red-500">2B+</span>
                    <span className="text-white">Streams</span>
                </p>

                {/* Buttons */}
                <div className="flex flex-wrap gap-3 sm:gap-4">
                    <button className="bg-red-600 px-4 sm:px-6 py-2 rounded-3xl font-semibold hover:bg-red-700 transition text-sm sm:text-base">
                        Play
                    </button>
                    <button className="bg-gray-700 px-4 sm:px-6 py-2 rounded-3xl font-semibold hover:bg-gray-600 transition text-sm sm:text-base">
                        Watch Trailer
                    </button>
                </div>
            </div>
            <PosterCarousel />
        </div>
    );
};

export default HeroBanner;




