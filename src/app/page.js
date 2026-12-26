import Hero from "@/components/Hero";
import Top50 from "@/components/Top50";
import Awards from "@/components/Awards";
import Menu from "@/components/Menu";
import HomeGallery from "@/components/HomeGallery";
import Contact from "@/components/Contact";
import HolidayModal from "@/components/HolidayModal";

export default function Home() {
    return (
        <>
            <HolidayModal />
            <Hero />
            <Top50 />

            <section id="about">
                <Awards />
            </section>

            <section id="menu">
                <Menu />
            </section>

            <section id="gallery">
                <HomeGallery />
            </section>

            <section id="contact">
                <Contact />
            </section>
        </>
    );
}
