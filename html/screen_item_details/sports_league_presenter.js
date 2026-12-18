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
		if (newMainModel.type == 9) {
			var model = getItemDetailsViewModel();
			currenMainModel = newMainModel;
			if (model.item) {
				document.getElementById("NameId").innerHTML = "name: " + model.item.name;							
				setImage("LogoOnDarkId", model.item.logoOnDark);
				setImage("LogoOnWhiteId", model.item.logoOnWhite);
			}
		}
	}
}



