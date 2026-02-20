import LanguageButtonCard from "@/components/LanguageButtonCard"

export default function CardList(props) {

	const languages = props.languages;

	return languages.map (language => <LanguageButtonCard key={language.id} language={language} />)
}