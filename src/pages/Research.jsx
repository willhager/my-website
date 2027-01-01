import Hero from "../components/Hero/Hero";
import IndexedList from "../components/IndexedList/IndexedList"

function Research({content}) {
    return (
        <>
        <Hero content = {content["hero"]}></Hero>
        <IndexedList content={content["papers"]}></IndexedList>
        {content["preprints"].items && <IndexedList content={content["preprints"]}></IndexedList>}
        <IndexedList content={content["projects"]}></IndexedList>
        </>
    )
}

export default Research;