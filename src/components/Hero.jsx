import hero from "../assets/hero3.jpg";

export default function Hero({ heroRef }) {
	console.log(heroRef);

	return (
		<section ref={heroRef} className="relative h-screen overflow-hidden">
			<img
				src={hero}
				alt=""
				className="absolute inset-0 h-full w-full object-cover"
			/>
			<div className="absolute inset-0 bg-black/60" />
			<div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-8">
				<div className="mx-w-3xl">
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
					{/* <p className="mt-8 max-w-lg text-lg leading-8 text-neutral-300">
						Award-winning craft beer, seasonal food and unforgettable events,
						all under one roof.
					</p> */}

					<button className="mt-12 rounded-full bg-neutral-100 px-8 py-4 font-semibold text-black transition duration-300 hover:-translate-y-0.5 hover:bg-neutral-300 cursor-pointer shadow-xl">
						View Menu
					</button>
				</div>
			</div>
			{/* <h1 className="text-6xl font-bold">
				Craft Beer.
				<br />
				Good food.
				<br />
				Good Times.
			</h1>

			<p className="text-gray-400 text-xl">Discover our brewery and bars.</p>

			<div className="flex gap-4">
				<button className="bg-white text-black px-6 py-3 rounded">
					View Menu
				</button>

				<button className="border border-white px-6 py-3 rounded">
					Shop Merch
				</button>
			</div> */}
		</section>
	);
}
