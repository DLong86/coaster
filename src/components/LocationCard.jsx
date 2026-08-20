import { LuMapPin, LuClock3, LuPhone, LuArrowUpRight } from "react-icons/lu";
import { FaInstagram } from "react-icons/fa6";

export default function LocationCard({
	title,
	address,
	phone,
	hours,
	directionsUrl,
	instagramUrl,
}) {
	return (
		<article className="flex-col space-y-6 text-zinc-900 border-t border-zinc-300 pt-6">
			<h3 className="text-2xl font-medium uppercase tracking-[0.15em] ">
				{title}
			</h3>
			<div className="space-y-6">
				<div className="flex items-start gap-3">
					<LuMapPin className="mt-1 text-zinc-500" />
					<p>{address}</p>
				</div>
				<div className="flex items-start gap-3">
					<LuPhone className="mt-1 text-zinc-500" />
					<p>{phone}</p>
				</div>
				<div className="flex items-start gap-3">
					<LuClock3 className="mt-1 text-zinc-500" />
					<div className="flex flex-col gap-1">
						<p className="text-sm font-medium uppercase tracking-wider">
							Opening Hours
						</p>
						<p>
							{hours.map((line) => (
								<p key={line}>{line}</p>
							))}
						</p>
					</div>
				</div>
			</div>
			<div href="" className="flex items-center gap-6 pt-2">
				<a
					href={directionsUrl}
					target="_blank"
					rel="noopener noreferrer"
					className="inline-flex items-center gap-2 uppercase tracking-[0.2em] text-sm font-semibold transition-colors duration-300 hover:text-amber-400"
				>
					Directions
					<LuArrowUpRight size={16} />
				</a>
				<a
					href={instagramUrl}
					className="inline-flex items-center gap-2 uppercase tracking-[0.2em] text-sm font-semibold transition-colors duration-300 hover:text-amber-400"
				>
					<FaInstagram size={16} />
					Instagram
				</a>
			</div>
		</article>
	);
}
