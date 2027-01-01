import "./IndexedList.css";

function IndexedList({content}) {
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
                <p className="ilist-heading-serif">{content.items.length} {entryText}</p>
            </div>

            {content.items.map((item, index) => {
                let header;
                if (item.ref !== null) {
                    header = <h3 className="ilist-item-heading"><a href={item.ref} target="_blank" rel="noreferrer">{item.header}</a></h3>;
                }
                else {
                    header = <h3 className="ilist-item-heading">{item.header}</h3>;
                }
                
                return (
                    <div className="ilist-item" key={index}>
                        <p className="ilist-index">{toRoman(index + 1)}.</p>
                        <div className="ilist-item-col">
                            {header}
                            <p className="ilist-item-subheading">{item.sub}</p>
                            <div className="ilist-skills-row">
                                {item.skills.map((skill, skindex) => {
                                    return (
                                        <p className="ilist-skill" key={skindex}>{skill}</p>
                                    )
                                })}
                            </div>
                        </div>
                        <div className="ilist-item-farright">
                            <p className="ilist-item-subheading">{item.across}</p>
                        </div>
                    </div>
                )
            })}
        </div>


        
    )
}

export default IndexedList;