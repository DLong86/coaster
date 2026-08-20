import LocationCard from "./LocationCard";

export default function VisitSection() {
	return (
		<section className="bg-[#f6f3ee] text-zinc-900 mx-auto px-8 md:py-20 pb-20">
			<div className="mx-auto max-w-5xl px-6">
				<h2 className="pt-12 md:pt-0 text-4xl font-light uppercase tracking-[0.25em] text-center">
					Visit Us
				</h2>

				<div className="mt-16 grid gap-12 lg:grid-cols-2">
					<LocationCard
						title="Shimokitazawa"
						address="〒155-0032 Tokyo, Setagaya City, Daizawa, 5 Chome−19−13, Kosei Haimu, １F"
						phone="03-5787-6397"
						hours={["Daily · 12:00–23:30"]}
						directionsUrl="https://maps.app.goo.gl/uwRvm3ijxqmQ3WMU7"
						instagramUrl="https://www.instagram.com/coastershimokitazawa/"
					/>
					<LocationCard
						title="Aobadai"
						address="Bloom Aobadai 1F, 2 Chome-20-6 Aobadai, Meguro City, Tokyo 153-0042"
						phone="03-6303-1211"
						hours={[
							"Wed–Fri · 15:00–23:30",
							"Sat–Sun · 12:00–23:30",
							"Mon–Tue · Closed",
						]}
						directionsUrl="https://maps.app.goo.gl/uwRvm3ijxqmQ3WMU7"
						instagramUrl="https://www.instagram.com/coasteraobadai/"
					/>
				</div>
			</div>
		</section>
	);
}
// https://maps.app.goo.gl/uwRvm3ijxqmQ3WMU7
