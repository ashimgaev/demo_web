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
		if (newMainModel.type == 10) {
			var model = getItemDetailsViewModel();
			currenMainModel = newMainModel;
			if (model.item) {
				document.getElementById("ScoreId").innerHTML = "score: " + model.item.home_score;
				document.getElementById("BanerCatId").innerHTML = "category: " + model.item.banner.category;
				document.getElementById("BanerResId").innerHTML = "res id: " + model.item.banner.resId;
				document.getElementById("BanerFallbackId").innerHTML = "fallback text: " + model.item.banner.fallBackText;
					
				document.getElementById("DynamicTypeId").innerHTML = "type: " + model.item.dynamicContent.type;
				document.getElementById("DynamicDescId").innerHTML = "desc: " + model.item.dynamicContent.desc;

				{
					document.getElementById("HomeTeamDivId").innerHTML = model.item.home_team.name;
					let hTeamAssetId = model.item.home_team.id;
					document.getElementById("HomeTeamDivId").onclick = function (ev) {
						sentItemSelectEvent(hTeamAssetId);
					};
				}	

				{
					document.getElementById("AwayTeamDivId").innerHTML = model.item.away_team.name;
					let aTeamAssetId = model.item.away_team.id;
					document.getElementById("AwayTeamDivId").onclick = function (ev) {
						sentItemSelectEvent(aTeamAssetId);
					};
				}				
			}
		}
	}
}



