import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { FaStar, FaQuoteLeft } from 'react-icons/fa';

const reviews = [
  { text: "The Haldi decoration exceeded all expectations. Every single guest was amazed. Mustakim and his team went above and beyond.", author: "Priya & Rahul", event: "Haldi Ceremony", city: "Nagpur", avatar: "P" },
  { text: "Professional team, beautiful designs, and flawless execution. They transformed our wedding venue into something straight out of a magazine.", author: "Neha & Vikram", event: "Grand Wedding", city: "Nagpur", avatar: "N" },
  { text: "Booked a birthday surprise for my wife. The room setup was absolutely breathtaking. Worth every penny!", author: "Amit Sharma", event: "Anniversary Surprise", city: "Nagpur", avatar: "A" },
  { text: "Our corporate gala looked world-class. The stage design, the florals, the lighting — everything was perfect. Highly recommend!", author: "Sneha Mehta", event: "Corporate Gala", city: "Nagpur", avatar: "S" },
  { text: "From concept to execution, Zulfiqar Events delivered pure magic. Our Mehndi night was the talk of the town for weeks!", author: "Fatima & Adil", event: "Mehndi Night", city: "Nagpur", avatar: "F" },
];

const Testimonials = () => {
  return (
    <section id="reviews" className="section-padding bg-neutral-900 text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand/5 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gold/5 rounded-full blur-[120px]" />

      <div className="container-luxury relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-8 bg-gold" />
            <span className="text-gold text-sm font-semibold uppercase tracking-[0.2em]">Testimonials</span>
            <div className="h-px w-8 bg-gold" />
          </div>
          <h2 className="text-heading font-serif font-bold text-white mb-4">
            Words That Make Us <span className="text-gradient-gold">Proud</span>
          </h2>
          <p className="text-neutral-400 text-lg">Real stories from real families who trusted us with their celebrations.</p>
        </div>

        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={24}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          className="pb-14 [&_.swiper-pagination-bullet]:bg-white/30 [&_.swiper-pagination-bullet-active]:bg-gold"
        >
          {reviews.map((review, index) => (
            <SwiperSlide key={index}>
              <div className="glass-dark-premium rounded-2xl p-7 h-full flex flex-col">
                <FaQuoteLeft className="text-gold/40 text-2xl mb-4" />

                <div className="flex text-gold gap-0.5 mb-4">
                  {[...Array(5)].map((_, i) => <FaStar key={i} size={13} />)}
                </div>

                <p className="text-neutral-300 text-sm leading-relaxed mb-6 flex-1 italic">
                  &ldquo;{review.text}&rdquo;
                </p>

                <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                  <div className="w-10 h-10 rounded-full gradient-gold flex items-center justify-center text-neutral-900 font-bold text-sm">
                    {review.avatar}
                  </div>
                  <div>
                    <h4 className="font-semibold text-white text-sm">{review.author}</h4>
                    <p className="text-neutral-500 text-xs">{review.event} · {review.city}</p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Testimonials;
