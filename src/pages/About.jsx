import Hero from "../components/Hero/Hero";
import SkillsList from "../components/SkillsList/SkillsList";

function About( {content} ) {
    return (
        <>
            <Hero content={content.hero}></Hero>
            <SkillsList content={content.skills}></SkillsList>
        </>
    )
}

export default About;