import Hero from "../components/Hero/Hero";
import IndexedList from "../components/IndexedList/IndexedList"

function Home({content}) {
    return (
        <>
        <Hero content={content["hero"]}></Hero>
        <IndexedList content={content["work"]}></IndexedList>
        <IndexedList content={content["projects"]}></IndexedList>
        </>
    )
}

export default Home;