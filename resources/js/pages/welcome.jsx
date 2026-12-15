import ClientLayout from '@/layouts/client-layout';
import HomeProduct from './components/HomeProduct';
import HomeCategory from './components/HomeCategory';
import HeroSection from './components/HeroSection';
import HomeContact from './components/HomeContact';
import HomeAbout from './components/HomeAbout';



export default function Welcome({categories, games, id}) {
    return (
        
        <ClientLayout>
            <HeroSection />
            <section>
                <HomeCategory categories={categories} activeId={id} />
                <HomeProduct games={games} />
            </section>
            <HomeContact/>
            <HomeAbout/>
        </ClientLayout>
    );
}
