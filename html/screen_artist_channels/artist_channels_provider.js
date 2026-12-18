function send(uri) {
	var req = new XMLHttpRequest();
	req.open("GET", uri, false);
	req.send();
	return JSON.parse(req.responseText);
}

function getMainModel() {
	return send(artistChannelsMainUrl);
}

function getResultsModel() {
	return send(artistChannelsResultsModelUrl);
}

function sendMainSelectEvent(index) {
	return send(artistChannelsSelectRequestUrl + index);
}

function resetModel() {
	return send(artistChannelsResetModelUrl);
}

function makeModel() {
	return send(artistChannelsMakeModelUrl);
}

function sendRemoveEvent(index) {
	return send(artistChannelsRemoveRequestUrl + index);
}
