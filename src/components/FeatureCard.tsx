import Image from "next/image";

interface FeatureCardProps {
  image: string;
  title: string;
 
}

export default function FeatureCard({
  image,
  title,
}: FeatureCardProps) {
  return (
    <div className="group flex h-full min-h-35 w-full flex-col items-center justify-between rounded-3xl border border-gray-200 bg-white px-8 py-6 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative mb-5 h-16 w-36">
        <Image
          src={image}
          alt={title}
          fill
          className="object-contain"
        />
      </div>

      <h3 className="text-center text-xl font-bold text-[#0F172A]">
        {title}
      </h3>
    </div>
  );
}