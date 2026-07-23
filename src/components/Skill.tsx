import Image from "next/image";

interface SkillProps {
  step: number;
  image: string;
  title: string;
  description: string;
}

const Skill = ({ step, image, title, description }: SkillProps) => {
  return (
    <div className="relative mx-auto flex aspect-square w-full max-w-[280px] flex-col items-center justify-between rounded-3xl border border-[#69A9FF] bg-[#EEF5FF] px-5 py-7 shadow-lg sm:max-w-[300px] lg:max-w-[320px]">
      {/* Left accent */}
      <div className="absolute top-1/2 -left-[10px] h-[65%] w-[10px] -translate-y-1/2 rounded-full bg-[#2F80ED]" />

      {/* Right accent */}
      <div className="absolute top-1/2 -right-[10px] h-[65%] w-[10px] -translate-y-1/2 rounded-full bg-[#2F80ED]" />

      {/* Step number */}
      <div className="absolute top-5 left-5 flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#69A9FF] bg-white text-lg font-bold text-gray-900 shadow-sm">
        {step}
      </div>

      {/* Icon */}
      <div className="mt-8 flex h-20 w-20 items-center justify-center rounded-full bg-[#2F80ED] shadow-lg sm:h-[88px] sm:w-[88px]">
        <Image src={image} alt={title} width={36} height={36} className="object-contain" />
      </div>

      {/* Content */}
      <div className="mt-auto w-full text-center">
        <h3 className="text-base font-bold text-[#111827] sm:text-lg">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-gray-600">{description}</p>
      </div>
    </div>
  );
};

export default Skill;
