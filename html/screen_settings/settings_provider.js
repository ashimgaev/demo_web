function send(uri) {
	var req = new XMLHttpRequest();
	req.open("GET", uri, false);
	req.send();
	return JSON.parse(req.responseText);
}

function getMainModel() {
	return send(settingsMainUrl);
}

function getResultsModel() {
	return send(settingsResultsModelUrl);
}

function sendMainSelectEvent(index) {
	return send(settingsSelectRequestUrl + index);
}

function sendEnumSelectEvent(index, val) {
	return send(settingsSelectRequestUrl + index + "&value=" + val);
}

function makeModel() {
	return send(settingsMakeModelUrl);
}
