function send(uri) {
	var req = new XMLHttpRequest();
	req.open("GET", uri, false);
	req.send();
	return JSON.parse(req.responseText);
}

function getMainModel() {
	return send(sportsMainUrl);
}

function getEventsModel() {
	return send(sportsEventsModelUrl);
}

function getTeamsModel() {
	return send(sportsTeamsModelUrl);
}

function getLeaguesModel() {
	return send(sportsLeaguesModelUrl);
}

function sendMainSelectEvent(index) {
	return send(sportsSelectRequestUrl + index);
}

function resetModel() {
	return send(sportsResetModelUrl);
}

function makeModel() {
	return send(sportsMakeModelUrl);
}
