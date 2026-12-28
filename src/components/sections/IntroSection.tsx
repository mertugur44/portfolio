import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/MotionPrimitives";

export function IntroSection() {
  return (
    <section
      id="hakkimda"
      className="scroll-mt-16 bg-parchment py-24 text-void md:py-32"
    >
      <Container>
        <Reveal className="space-y-14 md:space-y-20">
          <h2 className="mx-auto max-w-4xl text-center font-serif text-3xl font-medium leading-[1.2] tracking-tight text-void sm:text-4xl lg:text-5xl">
            Fikri alıp çalışan bir ürüne dönüştürmeyi seviyorum.
          </h2>

          <div
            aria-hidden="true"
            className="h-px w-full bg-void/15"
          />

          <div className="grid gap-6 md:grid-cols-12 md:items-start md:gap-12">
            <h3 className="font-serif text-2xl font-semibold tracking-tight text-void sm:text-3xl md:col-span-5">
              Ben kimim?
            </h3>
            <p className="max-w-xl text-base leading-relaxed text-void/75 sm:text-lg md:col-span-7">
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
