function send(uri) {
	var req = new XMLHttpRequest();
	req.open("GET", uri, false);
	req.send();
	return JSON.parse(req.responseText);
}

function getMainModel() {
	return send(categoriesMainUrl);
}

function getViewModel() {
	return send(categoriesResultsModelUrl);
}

function sendMainSelectEvent(target, index) {
	return send(categoriesSelectRequestUrl + index + "&target=" + target);
}

function resetModel() {
	return send(categoriesResetModelUrl);
}

function makeModel() {
	return send(categoriesMakeModelUrl);
}

function sendAddToFavoriteEvent(index) {
	return send(categoriesAddToFavoritesRequestUrl + index);
}

function sendAddToPresetEvent(index) {
	return send(categoriesAddToPresetsRequestUrl + index);
}