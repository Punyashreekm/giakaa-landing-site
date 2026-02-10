import { Button } from "@/components/ui/button";

type Service = {
  title: string;
  image: string;
};

const services: Service[] = [
  {
    title: "Strategy & Digital Transformation",
    image:
      "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Application Services",
    image:
      "https://images.unsplash.com/photo-1483058712412-4245e9b90334?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Cloud Services",
    image:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Data, Analytics & Artificial Intelligence",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Sustainability & ESG Technology",
    image:
      "https://images.unsplash.com/photo-1506806732259-39c2d0268443?auto=format&fit=crop&w=900&q=80",
  },
];

export default function Services() {
  return (
    <section className="bg-[#E6F1FC]">
      <div className="section-padding">
        <div className="container-max space-y-12">
          <div className="flex flex-col gap-4 text-center md:flex-row md:items-end md:text-left md:justify-between">
            <div className="space-y-4 md:max-w-4xl">
              <p className="text-xs uppercase tracking-[0.4em] text-slate-600">
                Services
              </p>
              <h2 className="text-4xl font-semibold leading-tight text-slate-900 md:text-5xl">
                Our offerings are designed to drive meaningful outcomes, enhance
                customer experiences, and revolutionize industries with
                efficiency and speed.
              </h2>
              <p className="text-lg text-slate-600">
                From strategy to sustainability, we combine digital innovation
                with human-centered design to help you move faster and stay
                ahead.
              </p>
            </div>
            <a
              href="#services"
              className="flex items-center justify-center gap-2 text-sm font-semibold text-slate-900 transition hover:text-slate-700 md:justify-end"
            >
              View all
              <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-5">
            {services.map((service) => (
              <article
                key={service.title}
                className="flex h-full flex-col overflow-hidden rounded-[28px] border border-blue-100 bg-white shadow-sm shadow-slate-200 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="space-y-2 px-6 py-7">
                  <h3 className="text-lg font-semibold text-slate-900">
                    {service.title}
                  </h3>
                </div>
                <div className="flex-1 overflow-hidden rounded-b-[28px]">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="h-40 w-full object-cover"
                    loading="lazy"
                  />
                </div>
              </article>
            ))}
          </div>
          <div className="flex justify-center">
            <Button className="bg-[#2D6AE8] px-10 py-3 text-base font-semibold text-white hover:bg-[#1b53c7]">
              View More
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
