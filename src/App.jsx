import * as React from "react";
import "./App.css";

// Function to beautify JSON
function beautifyJson(jsonString) {
	try {
		const parsed = JSON.parse(jsonString);

		return JSON.stringify(parsed, null, 2);
	} catch (error) {
		return false;
	}
}

async function getClipboard() {
	const clipboardText = await navigator.clipboard.readText();

	return clipboardText;
}

export default function App() {
	const [prettyJsonValue, setPrettyJsonValue] = React.useState("");

	const handleClick = async () => {
		const clipboardText = await getClipboard();
		if (!clipboardText || clipboardText.trim() === "") {
			return;
		}

		const beautifiedJson = beautifyJson(clipboardText);
		console.log(beautifiedJson);
		setPrettyJsonValue(beautifiedJson);
	};

	return (
		<div className="flex flex-col h-screen">
			<header className="sticky top-0 right-0 left-0 navbar bg-primary text-primary-content z-999">
				<span className="text-xl font-bold mx-auto">JSON Beautifier</span>
			</header>
			<div className="top-20 flex flex-col lg:flex-row gap-4 p-4 grow">
				<button type="button" className="btn btn-primary" onClick={handleClick}>
					Beautify
				</button>
				<textarea
					name="jsonBeautified"
					id="jsonBeautified"
					className="textarea textarea-xs textarea-primary w-full dm-mono grow"
					placeholder="Your beautified JSON here..."
					rows={10}
					cols={50}
					value={prettyJsonValue}
				></textarea>
			</div>
		</div>
	);
}
