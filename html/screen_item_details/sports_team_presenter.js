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
		if (newMainModel.type == 8) {
			var model = getItemDetailsViewModel();
			currenMainModel = newMainModel;
			if (model.item) {
				document.getElementById("NameId").innerHTML = "name: " + model.item.name;
				document.getElementById("TeamId").innerHTML = "teamId: " + model.item.teamId;
				document.getElementById("LeagueId").innerHTML = "leagueId: " + model.item.leagueId;
				
				document.getElementById("BanerCatId").innerHTML = "category: " + model.item.banner.category;
				document.getElementById("BanerResId").innerHTML = "res id: " + model.item.banner.resId;
				document.getElementById("BanerFallbackId").innerHTML = "fallback text: " + model.item.banner.fallBackText;
								
				setImage("LogoOnDarkId", model.item.logoOnDark);
				setImage("LogoOnWhiteId", model.item.logoOnWhite);
			}
		}
	}
}



