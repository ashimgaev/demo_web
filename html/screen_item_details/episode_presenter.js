var currenMainModel;

function Start() {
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
		if (newMainModel.type == 4) {
			var model = getItemDetailsViewModel();
			currenMainModel = newMainModel;
			if (model.item) {
				document.getElementById("NameId").innerHTML = "name: " + model.item.name;
				document.getElementById("ConsumedId").innerHTML = "consumed: " + model.item.consumed;
				document.getElementById("IsSpecialId").innerHTML = "isSpecial: " + model.item.isSpecial;
				document.getElementById("DurationId").innerHTML = "duration: " + model.item.duration;
				document.getElementById("ExpiryDateId").innerHTML = "expiryDate: " + model.item.expiryDate;
				document.getElementById("OriginalAirTimeId").innerHTML = "originalAirTime: " + model.item.originalAirTime;
				document.getElementById("AiringDateId").innerHTML = "airingDate: " + model.item.airingDate;
				document.getElementById("IsPlayingId").innerHTML = "isPlaying: " + model.item.isPlaying;
				document.getElementById("IsMatureId").innerHTML = "isMature: " + model.item.isMature;
				document.getElementById("ExpirigSoonId").innerHTML = "expirigSoon: " + model.item.expirigSoon;
				document.getElementById("IsPodcastId").innerHTML = "isPodcast: " + model.item.isPodcast;
				
				document.getElementById("BanerCatId").innerHTML = "category: " + model.item.banner.category;
				document.getElementById("BanerResId").innerHTML = "res id: " + model.item.banner.resId;
				document.getElementById("BanerFallbackId").innerHTML = "fallback text: " + model.item.banner.fallBackText;
				
				document.getElementById("DynamicTypeId").innerHTML = "type: " + model.item.dynamicContent.type;
				document.getElementById("DynamicDescId").innerHTML = "desc: " + model.item.dynamicContent.desc;
				
				setImage("LogoId", model.item.logo);
				setImage("BgLogoId", model.item.bgImage);
			}
		}
	}
}

