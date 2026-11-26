import Image from 'next/image'

export function ImageBand() {
  return (
    <div className="relative h-[70vh] min-h-[420px] w-full overflow-hidden lg:h-[92vh]">
      <Image
        src="/images/mist-hill.jpg"
        alt="Seated Buddha statue on a forested hilltop, wrapped in rolling mist"
        fill
        sizes="100vw"
        className="object-cover object-[65%_center]"
      />
    </div>
  )
}
