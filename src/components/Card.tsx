import Image from "next/image";

interface CardProps {
  image: string;
  title: string;
  subtitle: string;
}

const Card = ({ image, title, subtitle }: CardProps) => {
  return (
    <div className="flex h-full w-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
      {/* Image */}
      <div className="relative h-44 w-full">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover"
        />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col px-6 py-4 text-center">
        <h2 className="text-2xl font-bold text-[#2F80ED]">
          {title}
        </h2>

        <p className="mt-2 text-sm leading-relaxed text-gray-700">
          {subtitle}
        </p>
      </div>
    </div>
  );
};

export default Card;