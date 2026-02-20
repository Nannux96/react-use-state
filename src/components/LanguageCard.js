import { useState } from "react"

export default function LanguageButtonCard(props) {


	const language = props.language;

	return <div className="componente">
		<h2>{language.title}</h2>
		<p>{language.description}</p>
	</div>
}