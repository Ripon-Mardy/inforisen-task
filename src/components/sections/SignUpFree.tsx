import Image from "next/image";
import Link from "next/link";

export default function SignUpFree() {
  return (
    <Link href="#" className="btn-primary">
      <Image
        loading="lazy"
        src="/img/icons/lock.svg"
        alt=""
        width={16}
        height={16}
      />
      Sign Up for Free
    </Link>
  );
}
