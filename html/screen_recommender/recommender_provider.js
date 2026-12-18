function send(uri) {
	var req = new XMLHttpRequest();
	req.open("GET", uri, false);
	req.send();
	return JSON.parse(req.responseText);
}

function getMainModel() {
	return send(recommenderMainUrl);
}

function getResultsModel() {
	return send(recommenderResultsModelUrl);
}

function sendMainSelectEvent(index) {
	return send(recommenderSelectRequestUrl + index);
}

function resetModel() {
	return send(recommenderResetModelUrl);
}

function makeModel(type) {
	return send(recommenderMakeModelUrl + type);
}

function makeSpotsLightModel(index) {
	return send(recommenderMakeModelUrl + "4" + "&index=" + index);
}

function sendAddToFavoriteEvent(index) {
	return send(recommenderAddToFavoritesRequestUrl + index);
}