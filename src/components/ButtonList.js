export default function ButtonList(props) {

	const languages = props.languages;
	const selectedId = props.selectedId;
	const setSelectedId = props.setSelectedId;

	return <div>
		{languages.map(language => <button key={language.id} className={selectedId == language.id ? "btn-on" : ""} onClick={() => setSelectedId(language.id)}>{language.title}</button>)}
	</div>
}