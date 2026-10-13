import "./main.scss";
import man from "../../image/man.jpg";
import abImg from "../../image/ab-img.png";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { CiMail, CiLocationOn, CiPhone, CiLocationArrow1 } from "react-icons/ci";
import { FaInstagram, FaGithub, FaTelegram } from "react-icons/fa";
import { LuLayoutTemplate, LuRocket, LuSmartphone } from "react-icons/lu";
import usePortfolioContent from "../../hooks/usePortfolioContent";

const serviceIcons = [LuLayoutTemplate, LuRocket, LuSmartphone];

const makeLoopSafeSlides = (items) => {
  if (!items.length) {
    return [];
  }

  if (items.length >= 6) {
    return items;
  }

  const result = [...items];

  while (result.length < 6) {
    items.forEach((item, index) => {
      result.push({ ...item, id: `${item.id}-copy-${result.length}-${index}` });
    });
  }

  return result.slice(0, 6);
};

function Main() {
  const { services, projects, testimonials } = usePortfolioContent();
  const projectSlidesForLoop = makeLoopSafeSlides(projects);
  const testimonialsForLoop = makeLoopSafeSlides(testimonials);

  return (
    <main className="main">
      <div className="container">
        <section className="home" id="home">
          <div className="home__left">
            <p className="home__left_hello">Salom, men</p>
            <h3 className="home__left_name">
              Jasurbek Ravshanov <span>Frontend Dasturchi</span>
            </h3>
            <p className="home__left_lead">
              Biznesingiz uchun zamonaviy, tezkor va ishonchli web saytlar yarataman.
              UI/UX, responsive va natijaga yo&apos;naltirilgan yechimlar.
            </p>
            <div className="home__left_location">
              <p>
                <CiMail /> jasurbekravshanov05@gmail.com
              </p>
              <p>
                <CiPhone />
                +998 93 898 40 80
              </p>
              <p>
                <CiLocationOn /> Sirdaryo Viloyati Xovos Tumani
              </p>
            </div>
            <div className="home__left_networc">
              <a href="https://t.me/Jas01_08" target="_blank" rel="noreferrer">
                <FaTelegram />
              </a>
              <a href="https://github.com/Jasur0" target="_blank" rel="noreferrer">
                <FaGithub />
              </a>
              <a
                href="https://www.instagram.com/_jas01.08/"
                target="_blank"
                rel="noreferrer"
              >
                <FaInstagram />
              </a>
            </div>
            <a href="#contact-form" className="home__left_btn">
              Hamkorlikni boshlash
            </a>
            <div className="home__stats">
              <div>
                <h4>20+</h4>
                <p>Yakunlangan vazifa</p>
              </div>
              <div>
                <h4>10+</h4>
                <p>Doimiy mijoz</p>
              </div>
              <div>
                <h4>99%</h4>
                <p>Ijobiy fikr</p>
              </div>
            </div>
          </div>
          <div className="home__rigth">
            <img src={man} alt="Jasurbek Ravshanov" />
          </div>
        </section>

        <section className="services">
          <h3>Xizmatlarim</h3>
          <div className="services__grid">
            {services.map((service, index) => {
              const Icon = serviceIcons[index % serviceIcons.length];

              return (
                <article className="services__card" key={service.id}>
                  <Icon />
                  <h4>{service.title}</h4>
                  <p>{service.description}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="about" id="about">
          <div className="about__left">
            <img src={abImg} alt="Men haqimda" />
          </div>
          <div className="about__right">
            <h3 className="about__right_title">Men haqimda</h3>
            <p className="about__right_text">
              Men Sirdaryoda faoliyat yuritadigan frontend dasturchiman. Maqsadim
              har bir mijoz uchun nafaqat chiroyli, balki natija beradigan, tez
              ishlaydigan va amaliy sayt tayyorlash.
            </p>
            <div>
              <span>HTML</span>
              <span>CSS</span>
              <span>SCSS</span>
              <span>JavaScript</span>
              <span>React</span>
              <span>Next</span>
              <span>Git</span>
              <span>Figma</span>
            </div>
          </div>
        </section>

        <section className="sites" id="projects">
          <h3>Loyihalarim</h3>
          <Swiper
            modules={[Autoplay, Pagination, Navigation]}
            spaceBetween={20}
            slidesPerView={1}
            loop={projectSlidesForLoop.length > 1}
            autoplay={{ delay: 2600, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            navigation
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="sites__swiper"
          >
            {projectSlidesForLoop.map((project) => (
              <SwiperSlide key={project.id}>
                <a
                  href={project.link || "#"}
                  className="sites__box"
                  target="_blank"
                  rel="noreferrer"
                >
                  <img src={project.image} alt={project.title} />
                  <h4>{project.title}</h4>
                  <p>{project.description}</p>
                </a>
              </SwiperSlide>
            ))}
          </Swiper>
        </section>

        <section className="testimonials" id="testimonials">
          <h3>Mijozlar fikri</h3>
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={20}
            slidesPerView={1}
            loop={testimonialsForLoop.length > 1}
            autoplay={{ delay: 3200, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            className="testimonials__swiper"
          >
            {testimonialsForLoop.map((item) => (
              <SwiperSlide key={item.id}>
                <article className="testimonials__card">
                  <p>{item.text}</p>
                  <h4>{item.name}</h4>
                  <span>{item.role}</span>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </section>

        <section className="contact" id="contact">
          <h4>Men bilan bog&apos;lanish uchun</h4>
          <div className="contact__box">
            <div>
              <CiLocationArrow1 />
            </div>
            <h5>Manzil</h5>
            <p>Bunyotkor mahallasi Xovos ko&apos;chasi</p>
          </div>
          <div className="contact__box">
            <div>
              <CiMail />
            </div>
            <h5>Elektron pochta</h5>
            <p>jasurbekravshanov05@gmail.com</p>
          </div>
          <div className="contact__box">
            <div>
              <CiPhone />
            </div>
            <h5>Telefon</h5>
            <p>+998 93 898 40 80</p>
          </div>
        </section>
      </div>
    </main>
  );
}

export default Main;
