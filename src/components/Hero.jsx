import hero from "../assets/hero3.jpg";
import coasterVid from "../assets/coaster-vid.mp4";

export default function Hero({ heroRef }) {
	console.log(heroRef);

	return (
		<section ref={heroRef} className="relative h-screen overflow-hidden">
			<video
				// autoPlay
				muted
				// loop
				playsInLine
				className="absolute inset-0 h-full w-full object-cover"
				src={coasterVid}
			></video>
			<div className="absolute inset-0 bg-black/5ﬁ0" />
			{/* <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-8"> */}
			{/* <div className="max-w-3xl">
					<p className="mb-5 text-sm uppercase tracking-[0.35em] text-amber-400">
						Craft Beer & Kitchen • Tokyo
					</p>
					<h1 className="max-w-4xl text-7xl font-bold uppercase leading-none md:text-9xl">
						Brewing
						<br />
						Good
						<br />
						Times.
					</h1>

					<button className="mt-12 rounded-full bg-neutral-100 px-8 py-4 font-semibold text-black transition duration-300 hover:-translate-y-0.5 hover:bg-neutral-300 cursor-pointer shadow-xl">
						View Menu
					</button>
				</div> */}
			{/* </div> */}
		</section>
	);
}
