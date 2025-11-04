import Navbar from '../Src/components/Navbar'
import Section1 from '../Src/components/Section1'
import Section2 from '../Src/components/Section2'
import Section3 from '../Src/components/Section3'
import Section4 from '../Src/components/Section4'
import Section5 from '../Src/components/Section5'
import Section6 from '../Src/components/Section6'
import Section7 from '../Src/components/Section7'
import Section8 from '../Src/components/Section8'
import Footer from '../Src/components/Footer'
import BouncingBall from '../Src/components/BouncingBall'

export default function Home() {
  return (
    <div>
        <Navbar/>
        <BouncingBall/>
        <Section1/>
        <Section2/>
        <Section3/>
        <Section4/>
        <Section5/>
        <Section6/>
        <Section7/>
        <Section8/>
      <footer>
        <Footer/>
      </footer>
    </div>
  )
}
