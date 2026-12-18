function decorateWithZoom(imgItem) {
	imgItem.onclick = function(event) {
		var newTab = window.open();
		var data = imgItem.src;
		setTimeout(function () {
			newTab.document.body.innerHTML = "<img src='" + data + "'>";
		}, 500);
		return false;
	}
}

function setImage(itemId, source) {
	var logoImgItem = document.getElementById(itemId);
	if (source.async_status == 1) {
		logoImgItem.src = itemDetailsImageUrl + source.url;
		decorateWithZoom(logoImgItem);
	}
	else if (source.async_status == 2) {
		logoImgItem.src = "";
		logoImgItem.alt = "Status: ERROR";
	}
	else if (source.async_status == 3) {
		logoImgItem.src = "../loading.gif";
	}
}