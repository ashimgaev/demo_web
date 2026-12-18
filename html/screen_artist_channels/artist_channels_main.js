var resultsTable;
var selectedTile;
var currenMainModel;

function allowBasketDrop(ev) {
  ev.preventDefault();
}

function onBasketDrop(ev) {
  ev.preventDefault();
  var url = ev.dataTransfer.getData("text");
  var idx = url.split("=")[1];
  sendRemoveEvent(idx);
}

function Start() {
	resultsTable = new ResultsTable();
	makeModel();
	UpdateViewAction();
	checkUpdates();
}

function ResultsTable() {
	this.mCurTr = null;
	this.table = document.getElementById("ResultsTableId");
	this.MAX_TILES_IN_ROW = 1;
	this.mCols = 0;
	this.addTile = function(TileAsset) {
		if (this.mCurTr == null || this.mCols == this.MAX_TILES_IN_ROW) {
			this.mCurTr = document.createElement("tr");
			this.table.appendChild(this.mCurTr);
			this.mCols = 0;
		}

		var td = document.createElement("td");
		td.className = "AssetRowStyle";
		
		var removeBtn = document.createElement("button");
		removeBtn.className = "closeStyle";
		removeBtn.onclick = function (ev) {
			sendRemoveEvent(TileAsset.id);
			ev.stopPropagation();
	    };
		td.appendChild(removeBtn);
		
		var descLabel = document.createElement("p");
	    descLabel.innerHTML = TileAsset.item.desc;
	    td.appendChild(descLabel);
		
		td.unselectable = "on";
		td.draggable=true;
		td.ondragstart = function (ev) {
			var obj = {details: artistChannelsShowDetailsRequestUrl + TileAsset.id, favorites: artistChannelsAddToFavoritesRequestUrl + TileAsset.id, presets: artistChannelsAddToPresetsRequestUrl + TileAsset.id };
			ev.dataTransfer.setData("text", JSON.stringify(obj));
		};
		
		td.onclick = function () {
			if (selectedTile != null) {
				selectedTile.style.border = "";
			}
			selectedTile = td;
			td.style.border = "3px solid #0000FF";
			sendMainSelectEvent(TileAsset.id);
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
		var model = getResultsModel();
		currenMainModel = newMainModel;
		resultsTable.clear("");
		
		if (model.async_status == 1) {
			if(model.items && model.items.length>0) {
				for (var i=0; i<model.items.length; i++) {
					resultsTable.addTile(model.items[i]);
				}
			} 
			else {
				resultsTable.clear("Empty list");
			}
		}
		else if (model.async_status == 2) {
			resultsTable.clear("Error");
		}		
		else {
			resultsTable.clear("Loading...");
		}
	}
}



