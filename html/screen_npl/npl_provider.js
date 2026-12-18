function send(uri) {
	var req = new XMLHttpRequest();
	req.open("GET", uri, false);
	req.send();
	return JSON.parse(req.responseText);
}

function getMainModel() {
	return send(nplMainUrl);
}

function getResultsModel() {
	return send(nplResultsModelUrl);
}

function getTimeLineModel() {
	return send(nplTimeLineModelUrl);
}

function sendMainSelectEvent(type, index) {
	return send(nplSelectRequestUrl + type + "&index=" + index);
}

function sendSeekEvent(val) {
	return send(nplSeekRequestUrl + val);
}

function resetModel() {
	return send(nplResetModelUrl);
}

function makeModel() {
	return send(nplMakeModelUrl);
}
