var mainDiv;
var currenMainModel;

function Start() {
	mainDiv = document.getElementById("MainDivId");
	UpdateViewAction();
	checkUpdates();
}

function checkUpdates() {
	setTimeout(
  () => {
    UpdateViewAction();
	checkUpdates();
  },
  1 * 1000
 );
}

function UpdateViewAction() {
	var newMainModel = getMainModel();
	if (currenMainModel == null || (newMainModel != null && newMainModel.last_time != currenMainModel.last_time)) {
		if (newMainModel.type == 1) {
			var model = getItemDetailsViewModel();
			currenMainModel = newMainModel;
			if (model.item) {
				document.getElementById("NameId").innerHTML = "name: " + model.item.name;
				document.getElementById("ChannelIdId").innerHTML = "channelId: " + model.item.channelId;
				document.getElementById("NumberId").innerHTML = "number: " + model.item.number;
				document.getElementById("SuperCatNameId").innerHTML = "super category name: " + model.item.superCatName;
				document.getElementById("PrimaryCatNameId").innerHTML = model.item.category.name;
				let catId = model.item.category.id;
				document.getElementById("PrimaryCatDivId").onclick = function (ev) {
					sentItemSelectEvent(catId);
				};
				
				document.getElementById("BanerCatId").innerHTML = "category: " + model.item.banner.category;
				document.getElementById("BanerResId").innerHTML = "res id: " + model.item.banner.resId;
				document.getElementById("BanerFallbackId").innerHTML = "fallback text: " + model.item.banner.fallBackText;
				var bannerButton = document.getElementById("BannerActionButtonId");
				if(model.item.banner.hasAction == true) {
					bannerButton.style.visibility  = "visible";
					let bannerId = model.item.banner.id;
					bannerButton.onclick = function (ev) {
						sentItemSelectEvent(bannerId);
					}
				} else {
					bannerButton.style.visibility  = "hidden";
				}
					
				document.getElementById("DynamicTypeId").innerHTML = "type: " + model.item.dynamicContent.type;
				document.getElementById("DynamicDescId").innerHTML = "desc: " + model.item.dynamicContent.desc;
				
				document.getElementById("PDTAlbumId").innerHTML = "song: " + model.item.liveCut.song_name;
				document.getElementById("PDTArtistId").innerHTML = "artist: " + model.item.liveCut.artist_name;
				
				setImage("listLogoId", model.item.list_logo);
				setImage("colorLogoId", model.item.color_logo);
			}
		}
	}
}



