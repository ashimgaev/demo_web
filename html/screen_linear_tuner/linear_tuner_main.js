var mainTable;
var selectedTile;
var currenMainModel;

function onBasketClick(ev) {
  clearRecentsHistory();
}

function Start() {
	mainTable = new MainTable();
	makeLinearTunerModel();
	UpdateViewAction();
	checkUpdates();
}

function MainTable() {
	this.mCurTr = null;
	this.table = document.getElementById("LinearTunerTableId");
	this.MAX_TILES_IN_ROW = 1;
	this.mCols = 0;
	this.addTile = function(RecentsAsset) {
		if (this.mCurTr == null || this.mCols == this.MAX_TILES_IN_ROW) {
			this.mCurTr = document.createElement("tr");
			this.table.appendChild(this.mCurTr);
			this.mCols = 0;
		}

		var td = document.createElement("td");
		td.className = "AssetRowStyle";
		td.id = RecentsAsset.id;
		td.innerHTML = RecentsAsset.item.desc;
		
		td.unselectable = "on";
		td.draggable=true;
		td.ondragstart = function (ev) {
			var obj = {details: linearTunerShowDetailsRequestUrl + td.id, favorites: linearTunerAddToFavoritesRequestUrl + td.id, presets: linearTunerAddToPresetsRequestUrl + td.id };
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
	
	this.clear = function(txt) {
		this.table.innerHTML = txt;
		this.mCurTr = null;
		this.mCols = 0;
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
		var model = getLinearTunerModel();
		currenMainModel = newMainModel;
		mainTable.clear("");
		if(model.items && model.items.length) {
			for (var i=0; i<model.items.length; i++) {
				mainTable.addTile(model.items[i]);
			}
		}
		else {
			mainTable.clear("Empty list");
		}
	}
}



