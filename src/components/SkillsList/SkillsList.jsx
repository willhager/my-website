import "./SkillsList.css";

function SkillsList({content}) {
    console.log(content.items)
    const toRoman = (num) => {
    const numerals = [
        [1000, "m"], [900, "cm"], [500, "d"], [400, "cd"],
        [100, "c"], [90, "xc"], [50, "l"], [40, "xl"],
        [10, "x"], [9, "ix"], [5, "v"], [4, "iv"], [1, "i"],
    ];

    let result = "";
    for (const [value, symbol] of numerals) {
        while (num >= value) {
        result += symbol;
        num -= value;
        }
    }
    return result;
    };

    let entryText = content.items.length > 1 ? "Entries" : "Entry"

    return (
        <div className="ilist-container">
            <div className="ilist-heading-row">
                <p className="ilist-heading">{content.header}</p>
            </div>

            {content.items.map((item, index) => {               
                return (
                    <div className="slist-item" key={index}>
                        <p className="ilist-index">{toRoman(index + 1)}.</p>
                        <div className="slist-item-row">
                            <h3 className="ilist-item-heading">{item.header}</h3>
                            <div className="slist-skills-row">
                                {item.skills.map((skill, skindex) => (
                                    <p className="slist-skill" key={skindex}>{skill}</p>
                                ))}
                            </div>
                        </div>
                    </div>
                )
            })}
        </div>


        
    )
}

export default SkillsList;