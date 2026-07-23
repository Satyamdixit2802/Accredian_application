import Image from "next/image";

interface SkillProps {
  step: number;
  image: string;
  title: string;
  description: string;
}

const Skill = ({
  step,
  image,
  title,
  description,
}: SkillProps) => {
  return (
    <div className="relative w-full max-w-[150px] rounded-3xl border border-[#69A9FF] bg-[#EEF5FF] px-8 py-10 shadow-lg">

      {/* Left Accent */}
      <div className="absolute -left-[10px] top-1/2 h-44 w-[10px] -translate-y-1/2 rounded-full bg-[#2F80ED]" />

      {/* Right Accent */}
      <div className="absolute -right-[10px] top-1/2 h-44 w-[10px] -translate-y-1/2 rounded-full bg-[#2F80ED]" />

      {/* Step Number */}
      <div className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#69A9FF] bg-white text-xl font-bold text-black shadow-sm">
        {step}
      </div>

      {/* Icon */}
      <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-[#2F80ED] shadow-xl">
        <Image
          src={image}
          alt={title}
          width={20}
          height={20}
          className="object-contain"
        />
      </div>

      {/* Content */}
      <div className="mt-8 text-center">
        <h3 className="text-4xl font-bold text-[#111827]">
          {title}
        </h3>

        <p className="mt-5 text-2xl leading-relaxed text-gray-700">
          {description}
        </p>
      </div>
    </div>
  );
};

export default Skill;