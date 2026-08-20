const features = [
	{
		title: "About",
		image: "https://www.beertiful.jp/wp-content/uploads/2024/01/IMG_6718.jpg",
	},
	{
		title: "Beer",
		image:
			"https://s3-ap-northeast-1.amazonaws.com/public-my-beer-2/uploads/rating/image/6993/be80e327-07a1-4f4d-9434-29e33d7c4d44.jpeg",
	},
	{
		title: "Food",
		image:
			"https://mochica.tokyo/wp-content/uploads/2020/07/coaster_%E3%83%8F%E3%83%B3%E3%83%8F%E3%82%99%E3%83%BC%E3%82%AB%E3%82%99%E3%83%BC-960x540.jpg",
	},
	{
		title: "Events",
		image: "https://media.timeout.com/images/105677615/750/422/image.jpg",
	},
];

export default function FeatureGrid() {
	return (
		<section className="bg-[#f6f3ee] pb-24">
			<div className="mx-auto max-w-7xl px-8">
				{/* <h2 className="mb-12 md:mb-20 text-center text-zinc-900 text-4xl font-light uppercase tracking-[#0.25em]">
					Explore Coaster
				</h2> */}

				<div className="grid gap-8 md:grid-cols-2">
					{features.map((feature) => (
						<div
							key={feature.title}
							className="h-80 group relative cursor-pointer overflow-hidden"
						>
							<img
								src={feature.image}
								alt={feature.title}
								className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
							/>

							<div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-all duration-700" />

							<h3 className="absolute bottom-8 left-8 text-3xl font-light uppercase tracking-widest text-white transition-all duration-500 group-hover:-translate-y-2 ">
								{feature.title}
							</h3>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
