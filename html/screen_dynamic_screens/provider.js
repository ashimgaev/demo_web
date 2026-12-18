function send(uri) {
	var req = new XMLHttpRequest();
	req.open("GET", uri, false);
	req.send();
	return JSON.parse(req.responseText);
}

function getMainModel() {
	return send(dynamicScreensMainUrl);
}

function getScreenModel() {
	return send(dynamicScreensEventsModelUrl);
}

function sendMainSelectEvent(index, screenValues) {
	return send(dynamicScreensSelectRequestUrl + index + "&screen_values=" + screenValues);
}

function resetModel() {
	return send(dynamicScreensResetModelUrl);
}

function makeModel() {
	return send(dynamicScreensMakeModelUrl);
}
