import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/MotionPrimitives";

export function IntroSection() {
  return (
    <section
      id="hakkimda"
      className="scroll-mt-16 bg-parchment py-24 text-void md:py-32"
    >
      <Container>
        <Reveal className="mx-auto max-w-4xl space-y-12 md:space-y-16">
          <h2 className="text-center font-serif text-3xl font-medium leading-[1.2] tracking-tight text-void sm:text-4xl lg:text-5xl">
            Fikri alıp çalışan bir ürüne dönüştürmeyi seviyorum.
          </h2>

          <div
            aria-hidden="true"
            className="h-px w-full bg-void/15"
          />

          <div className="grid gap-4 md:grid-cols-[13.5rem_1fr] md:items-baseline md:gap-8 lg:gap-10">
            <h3 className="font-serif text-2xl font-semibold tracking-tight text-void sm:text-3xl">
              Ben kimim?
            </h3>
            <p className="font-canvas-body text-lg font-medium leading-[1.62] text-[#1c140d] sm:text-xl md:text-[1.32rem]">
              İstanbul Beykent Üniversitesi Yazılım Mühendisliği mezunuyum.
              Projelerimde Java, Python ve C# ile backend, React ile arayüz
              geliştiriyorum. Canlıdaki projem Tadimetre&apos;de yorumlardan
              mekân öneren bir yapay zekâ asistanı tasarladım, bitirme projemde
              bir dil modelini finans alanında eğittim. HAWK ve VAKKO
              stajlarımda e-ticaret sistemlerini geliştirme ve test tarafından
              tanıdım.
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
