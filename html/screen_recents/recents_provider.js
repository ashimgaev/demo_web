function send(uri) {
	var req = new XMLHttpRequest();
	req.open("GET", uri, false);
	req.send();
	return JSON.parse(req.responseText);
}

function getMainModel() {
	return send(recentsMainUrl);
}

function getRecentsResultsModel() {
	return send(recentsResultsModelUrl);
}

function sendMainSelectEvent(index) {
	return send(recentsSelectRequestUrl + index);
}

function resetModel() {
	return send(recentsResetModelUrl);
}

function makeRecentsModel() {
	return send(recentsMakeModelUrl);
}

function clearRecentsHistory() {
	return send(recentsClearHistoryUrl);
}
