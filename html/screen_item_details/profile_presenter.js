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
		if (newMainModel.type == 7) {
			var model = getItemDetailsViewModel();
			currenMainModel = newMainModel;
			if (model.item) {
				document.getElementById("NameId").innerHTML = "name: " + model.item.name;
				document.getElementById("GupId").innerHTML = "gup: " + model.item.gup;
				document.getElementById("IsDefaultId").innerHTML = "isDefault: " + model.item.isDefault;
				document.getElementById("IsActiveId").innerHTML = "isActive: " + model.item.isActive;
				
				setImage("LogoId", model.item.logo);
			}
		}
	}
}



