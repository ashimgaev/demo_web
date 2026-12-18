function sendRequest(uri) {
	var req = new XMLHttpRequest();
	req.open("GET", uri , false);
	req.send();
	return JSON.parse(req.responseText);
}

function getMainModel() {
	return sendRequest(itemDetailsMainUrl);
}

function getItemDetailsViewModel() {
	return sendRequest(itemDetailsViewUrl);
}

function resetModel() {
	return sendRequest(itemDetailsViewResetUrl);
}

function sentItemSelectEvent(id) {
	return sendRequest(itemDetailsSelectUrl + id);
}

