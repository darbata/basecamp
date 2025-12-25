import Image from "next/image";

export default function Logo({className} : { className : string | null }) {
    return (
        <div className={`relative aspect-[983/612] ${className}`}>
            <Image src="/logo.png" alt="DSEC Logo" fill className="object-contain" />
        </div>
    )
}