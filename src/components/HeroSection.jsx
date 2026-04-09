import { format } from "date-fns";
import { motion } from "framer-motion";

function HeroSection({ currentMonth }) {
  return (
    <div className="relative h-64 w-full overflow-hidden sm:h-80 lg:h-[380px]">
      <img
        src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=80"
        alt="Mountain adventure"
        className="h-full w-full object-cover"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/20 to-transparent" />

      <div className="absolute left-1/2 top-0 z-20 h-6 w-24 -translate-x-1/2 rounded-b-full border-x border-b border-neutral-400 bg-white/90" />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.5 }}
        className="absolute bottom-6 right-6 text-right text-white"
      >
        <p className="text-sm uppercase tracking-[0.3em] text-white/80">
          Interactive Calendar
        </p>
        <h1 className="text-3xl font-bold sm:text-4xl lg:text-5xl">
          {format(currentMonth, "yyyy")}
        </h1>
        <h2 className="text-xl font-semibold sm:text-2xl lg:text-3xl">
          {format(currentMonth, "MMMM")}
        </h2>
      </motion.div>
    </div>
  );
}

export default HeroSection;