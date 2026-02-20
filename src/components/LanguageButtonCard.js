import { useState } from "react"

export default function LanguageButtonCard(props) {


	const language = props.language;
	const [isOn, setIsOn] = useState(false);

	function toggleCard () {
		setIsOn(!isOn)
	}

	return <div className="componente">
		<button onClick={toggleCard} className={isOn ? "btn-on" : "btn-off"}>{language.title}</button>
		{isOn && <p>{language.description}</p> }
	</div>
}