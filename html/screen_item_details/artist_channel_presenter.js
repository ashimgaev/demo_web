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
		if (newMainModel.type == 5 || newMainModel.type == 6) {
			var model = getItemDetailsViewModel();
			currenMainModel = newMainModel;
			if (model.item) {
				document.getElementById("NameId").innerHTML = "name: " + model.item.name;
				
				document.getElementById("BanerCatId").innerHTML = "category: " + model.item.banner.category;
				document.getElementById("BanerResId").innerHTML = "res id: " + model.item.banner.resId;
				document.getElementById("BanerFallbackId").innerHTML = "fallback text: " + model.item.banner.fallBackText;
					
				document.getElementById("DynamicTypeId").innerHTML = "type: " + model.item.dynamicContent.type;
				document.getElementById("DynamicDescId").innerHTML = "desc: " + model.item.dynamicContent.desc;
				
				setImage("LogoId", model.item.logo);
				setImage("BgLogoId", model.item.bg_logo);
				setImage("FallBackogoId", model.item.fall_back_logo);
			}
		}
	}
}



