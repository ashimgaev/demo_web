function send(uri) {
	var req = new XMLHttpRequest();
	req.open("GET", uri, false);
	req.send();
	return JSON.parse(req.responseText);
}

function getMainModel() {
	return send(messagesMainUrl);
}

function getResultsModel() {
	return send(messagesResultsModelUrl);
}

function sendMainSelectEvent(index) {
	return send(messagesSelectRequestUrl + index);
}

function resetModel() {
	return send(messagesResetModelUrl);
}

function makeModel() {
	return send(messagesMakeModelUrl);
}

