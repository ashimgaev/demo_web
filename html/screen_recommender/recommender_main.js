var resultsTable;
var categoriesList;
var selectedTile;
var currenMainModel;

function Start() {
	categoriesList = new CategoriesList();
	resultsTable = new ResultsTable();
	onStartUpButtonClick();
	UpdateViewAction();
	checkUpdates();
}

function markButtonSelected(btn, sel) {
	if (sel) {
		btn.className = "ButtonStyleSelected";
	} else {
		btn.className = "ButtonStyleUnSelected";
	}
}

function onShowAODButtonClick(event) {
	resultsTable.clear("");
	markButtonSelected(document.getElementById("ShowAODButtonId"), true);
	markButtonSelected(document.getElementById("ChannelAODButtonId"), false);
	markButtonSelected(document.getElementById("OtherFeedsButtonId"), false);
	markButtonSelected(document.getElementById("StartUpButtonId"), false);
	markButtonSelected(document.getElementById("RelatedButtonId"), false);
	markButtonSelected(document.getElementById("ForYouButtonId"), false);
	markButtonSelected(document.getElementById("SpotsLightButtonId"), false);
	makeModel(8); // 8 - Show AOD
}

function onChannelAODButtonClick(event) {
	resultsTable.clear("");
	markButtonSelected(document.getElementById("ChannelAODButtonId"), true);
	markButtonSelected(document.getElementById("ShowAODButtonId"), false);
	markButtonSelected(document.getElementById("OtherFeedsButtonId"), false);
	markButtonSelected(document.getElementById("StartUpButtonId"), false);
	markButtonSelected(document.getElementById("RelatedButtonId"), false);
	markButtonSelected(document.getElementById("ForYouButtonId"), false);
	markButtonSelected(document.getElementById("SpotsLightButtonId"), false);
	makeModel(6); // 6 - Channel AOD
}

function onOtherFeedsButtonClick(event) {
	resultsTable.clear("");
	markButtonSelected(document.getElementById("OtherFeedsButtonId"), true);
	markButtonSelected(document.getElementById("ShowAODButtonId"), false);
	markButtonSelected(document.getElementById("ChannelAODButtonId"), false);
	markButtonSelected(document.getElementById("StartUpButtonId"), false);
	markButtonSelected(document.getElementById("RelatedButtonId"), false);
	markButtonSelected(document.getElementById("ForYouButtonId"), false);
	markButtonSelected(document.getElementById("SpotsLightButtonId"), false);
	makeModel(5); // 5 - OtherFeeds
}

function onForYouButtonClick(event) {
	resultsTable.clear("");
	markButtonSelected(document.getElementById("ChannelAODButtonId"), false);
	markButtonSelected(document.getElementById("ShowAODButtonId"), false);
	markButtonSelected(document.getElementById("OtherFeedsButtonId"), false);
	markButtonSelected(document.getElementById("StartUpButtonId"), false);
	markButtonSelected(document.getElementById("RelatedButtonId"), false);
	markButtonSelected(document.getElementById("ForYouButtonId"), true);
	markButtonSelected(document.getElementById("SpotsLightButtonId"), false);
	makeModel(1); // 1 - ForYou
}

function onRelatedButtonClick(event) {
	resultsTable.clear("");
	markButtonSelected(document.getElementById("ChannelAODButtonId"), false);
	markButtonSelected(document.getElementById("ShowAODButtonId"), false);
	markButtonSelected(document.getElementById("OtherFeedsButtonId"), false);
	markButtonSelected(document.getElementById("RelatedButtonId"), true);
	markButtonSelected(document.getElementById("ForYouButtonId"), false);
	markButtonSelected(document.getElementById("StartUpButtonId"), false);
	markButtonSelected(document.getElementById("SpotsLightButtonId"), false);
	makeModel(2); // 2 - Related
}

function onStartUpButtonClick(event) {
	resultsTable.clear("");
	markButtonSelected(document.getElementById("ChannelAODButtonId"), false);
	markButtonSelected(document.getElementById("ShowAODButtonId"), false);
	markButtonSelected(document.getElementById("OtherFeedsButtonId"), false);
	markButtonSelected(document.getElementById("StartUpButtonId"), true);
	markButtonSelected(document.getElementById("RelatedButtonId"), false);
	markButtonSelected(document.getElementById("ForYouButtonId"), false);
	markButtonSelected(document.getElementById("SpotsLightButtonId"), false);
	makeModel(3); // 3 - StartUp
}

function onSpotsLightButtonClick(event) {
	resultsTable.clear("");
	markButtonSelected(document.getElementById("ChannelAODButtonId"), false);
	markButtonSelected(document.getElementById("ShowAODButtonId"), false);
	markButtonSelected(document.getElementById("OtherFeedsButtonId"), false);
	markButtonSelected(document.getElementById("StartUpButtonId"), false);
	markButtonSelected(document.getElementById("RelatedButtonId"), false);
	markButtonSelected(document.getElementById("ForYouButtonId"), false);
	markButtonSelected(document.getElementById("SpotsLightButtonId"), true);
	makeSpotsLightModel(0); // 4 - SpotsLight
}

function ResultsTable() {
	this.mCurTr = null;
	this.table = document.getElementById("ResultsTableId");
	this.MAX_TILES_IN_ROW = 1;
	this.mCols = 0;
	this.addTile = function(ItemAsset) {
		if (this.mCurTr == null || this.mCols == this.MAX_TILES_IN_ROW) {
			this.mCurTr = document.createElement("tr");
			this.table.appendChild(this.mCurTr);
			this.mCols = 0;
		}

		var td = document.createElement("td");
		td.className = "AssetRowStyle";
		td.id = ItemAsset.id;
		td.innerHTML = ItemAsset.item.desc;
		
		td.unselectable = "on";
		td.draggable=true;
		td.ondragstart = function (ev) {
			var obj = {details: recommenderShowDetailsRequestUrl + td.id, favorites: recommenderAddToFavoritesRequestUrl + td.id, presets: recommenderAddToPresetsRequestUrl + td.id };
			ev.dataTransfer.setData("text", JSON.stringify(obj));
		};
		
		td.onclick = function () {
			if (selectedTile != null) {
				selectedTile.style.border = "";
			}
			selectedTile = td;
			td.style.border = "3px solid #0000FF";
			sendMainSelectEvent(td.id);
	    };
		this.mCurTr.appendChild(td);
		this.mCols++;
	}
	
	this.clear = function(txt, status_info) {
		this.table.innerHTML = txt;
		if(status_info != null && status_info.length > 0) {
			this.table.innerHTML = this.table.innerHTML + ": " + status_info;
		}
		this.mCurTr = null;
		this.mCols = 0;
	}
}

function CategoriesList() {
	this.size = 0;
	this.table = document.getElementById("CategoriesInputId");
	this.addCategory = function(name, id) {
		var opt = document.createElement("option");
		opt.value = id;
		opt.innerHTML = name;
		this.table.appendChild(opt);
		this.size++;
	}
	
	this.table.onchange = function() {
		if (this.value != -1) {
			makeSpotsLightModel(this.value);
		}
	}
	
	this.clear = function(txt) {
		this.table.innerHTML = txt;
		this.size = 0;
	}
	
	this.setVisible = function(isVisible) {
		if (isVisible) {
			this.table.className = "CategoriesListVisibleStyle";
		} else {
			this.table.className = "CategoriesListNotVisibleStyle";
		}
	}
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
		var model = getResultsModel();
		currenMainModel = newMainModel;
		resultsTable.clear("", "");
		
		if (model.mode != 4) {
			categoriesList.clear();
			categoriesList.setVisible(false);
		} else if (categoriesList.size == 0) {
			if(model.superCats) {
				categoriesList.setVisible(true);
				categoriesList.addCategory("Select Category", -1);
				for (var i=0; i<model.superCats.length; i++) {
					categoriesList.addCategory(model.superCats[i].name, i);
				}
			}
		}
		
		if (model.async_status == 1) {
			if(model.items && model.items.length>0) {
				for (var i=0; i<model.items.length; i++) {
					resultsTable.addTile(model.items[i]);
				}
			} 
			else {
				resultsTable.clear("Empty list", "");
			}
		}
		else if (model.async_status == 2) {
			resultsTable.clear("Error", model.status_info);
		}		
		else {
			resultsTable.clear("Loading...", "");
		}
	}
}



