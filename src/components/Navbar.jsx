import { useState, useEffect, useRef } from "react";
import logo from "../assets/coaster-logo.svg";

export default function Navbar({ isHeroVisible }) {
	// const [scrolled, setScrolled] = useState(false);

	// useEffect(() => {
	// 	const handleScroll = () => {
	// 		setScrolled(window.scrollY > 100);
	// 	};

	// 	window.addEventListener("scroll", handleScroll);

	// 	return () => window.removeEventListener("scroll", handleScroll);
	// }, []);

	return (
		<header className="fixed top-0 left-0 z-50 w-full">
			<div
				className={`absolute inset-0 bg-zinc-950/90 backdrop-blur-md transition-transform duration-700 ${
					isHeroVisible ? "-translate-y-full" : "translate-y-0"
				}`}
			/>

			<div
				className={`relative mx-auto flex max-w-7xl items-center justify-between px-8 transition-all duration-700 ${
					isHeroVisible ? "py-6" : "py-3"
				}`}
			>
				{/* <h1 className="text-2xl font-semibold tracking-[0.25rem] uppercase">
					Coaster
				</h1> */}
				<div className="h-16 flex items-center">
					<img
						src={logo}
						alt="coaster-logo"
						className={` object-contain transition-all duration-500 ${
							isHeroVisible
								? "h-28 w-28 md:h-34 md:w-34"
								: "h-16 w-16 md:h-22 md:w-22"
						}`}
					/>
				</div>

				<nav className="flex justify-between items-center p-6">
					<ul
						className={`hidden gap-10 text-sm uppercase tarcking-[0.24em] md:flex transitio-colors duration-700 ${
							isHeroVisible ? "text-white" : "text-stone-100"
						}`}
					>
						<li className="cursor-pointer transition hover:text-amber-400">
							Home
						</li>
						<li className="cursor-pointer transition hover:text-amber-400">
							About
						</li>
						<li className="cursor-pointer transition hover:text-amber-400">
							Menu
						</li>
						<li className="cursor-pointer transition hover:text-amber-400">
							Events
						</li>
						<li className="cursor-pointer transition hover:text-amber-400">
							Contact
						</li>
					</ul>
				</nav>
			</div>
		</header>
	);
}
