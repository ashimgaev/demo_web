function send(uri) {
	var req = new XMLHttpRequest();
	req.open("GET", uri, false);
	req.send();
	return JSON.parse(req.responseText);
}


function getMainModel() {
	return send(profilesMainUrl);
}

function getResultsModel() {
	return send(profilesResultsModelUrl);
}

function sendMainSelectEvent(index) {
	return send(profilesSelectRequestUrl + index);
}

function resetModel() {
	return send(profilesResetModelUrl);
}

function makeModel() {
	return send(profilesMakeModelUrl);
}

function sendCreateEvent(name, passwd) {
	return send(profilesCreateRequestUrl + "&name=" + name + "&password=" + passwd);
}

function sendLoginEvent(name, passwd) {
	return send(profilesLoginRequestUrl + "&name=" + name + "&password=" + passwd);
}

function sendLogoutEvent(index) {
	return send(profilesLogoutRequestUrl + "=" + index);
}

function sendUpdateEvent(index, name, avatar_id) {
	return send(profilesUpdateRequestUrl + index + "&name=" + name + "&avatar_id=" + avatar_id);
}
