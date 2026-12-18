function send(uri) {
	var req = new XMLHttpRequest();
	req.open("GET", uri, false);
	req.send();
	return JSON.parse(req.responseText);
}

function getMainModel() {
	return send(alertsMainUrl);
}

function getArtistAndSongsModel() {
	return send(alertsArtistAndSongAlertsModelUrl);
}

function getSportsModel() {
	return send(alertsSportsAlertsModelUrl);
}


function sendMainSelectEvent(index) {
	return send(alertsSelectRequestUrl + index);
}

function sendRemoveEvent(index) {
	return send(alertsRemoveRequestUrl + index);
}


function makeModel() {
	return send(alertsMakeModelUrl);
}
