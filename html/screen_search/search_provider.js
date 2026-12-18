function send(uri) {
	var req = new XMLHttpRequest();
	req.open("GET", uri, false);
	req.send();
	return JSON.parse(req.responseText);
}

function getMainModel() {
	return send(searchMainUrl);
}

function getSearchResultsModel() {
	return send(searchResultsModelUrl);
}

function getSearchFiltersModel() {
	return send(searchFiltersModelUrl);
}

function sendSearchForTextRequest(searchTerm) {
	return send(searchRequestForTextUrl + searchTerm);
}

function sendSearchForVoiceRequest() {
	return send(searchRequestForVoiceUrl);
}

function sendMainSelectEvent(index) {
	return send(searchSelectRequestUrl + index);
}

