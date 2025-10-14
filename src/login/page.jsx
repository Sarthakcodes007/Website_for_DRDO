import Link from "next/link";

<div className="flex gap-6 mt-8">
  <Link href="/dashboard">
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="bg-drdo-navy text-white px-6 py-3 rounded-lg font-semibold shadow-lg hover:bg-opacity-90 transition-all"
    >
      Access Portal
    </motion.button>
  </Link>

  <Link href="/login">
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="border-2 border-drdo-navy text-drdo-navy px-6 py-3 rounded-lg font-semibold shadow-lg hover:bg-drdo-navy hover:text-white transition-all"
    >
      Login
    </motion.button>
  </Link>
</div>
