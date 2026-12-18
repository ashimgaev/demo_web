function send(uri) {
	var req = new XMLHttpRequest();
	req.open("GET", uri, false);
	req.send();
	return JSON.parse(req.responseText);
}

function getMainModel() {
	return send(presetsMainUrl);
}

function getResultsModel() {
	return send(presetsResultsModelUrl);
}

function sendMainSelectEvent(index) {
	return send(presetsSelectRequestUrl + index);
}

function resetModel() {
	return send(presetsResetModelUrl);
}

function makeModel() {
	return send(presetsMakeModelUrl);
}

function sendRemoveEvent(index) {
	return send(presetsRemoveRequestUrl + index);
}

function sendRemoveAllEvent() {
	return send(presetsRemoveAllRequestUrl);
}
