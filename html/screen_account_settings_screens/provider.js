function send(uri) {
	var req = new XMLHttpRequest();
	req.open("GET", uri, false);
	req.send();
	return JSON.parse(req.responseText);
}

function getMainModel() {
	return send(accountSettingsMainUrl);
}

function getSubscriptionModel() {
	return send(accountSettingsEventsModelUrl);
}

function sendMainSelectEvent(index, screenValues) {
	return send(accountSettingsSelectRequestUrl + index + "&screen_values=" + screenValues);
}

function resetModel() {
	return send(accountSettingsResetModelUrl);
}

function makeModel() {
	return send(accountSettingsMakeModelUrl);
}
